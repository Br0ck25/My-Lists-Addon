// The items to save for a mixed list (movies and shows together) after one title is added or taken out.
//
// This used to be "the edited items, plus every item the list held that the edit does not mention" -- meant to
// keep the other kind of title. A title just taken out is exactly an item the list held that the edit no longer
// mentions, so it was put straight back and Remove did not last. With the edit available as a function, it is
// simply applied to the list as it stands, which keeps everything else and takes out only what was removed.
function combineMixedListItems(edited, current, applyEdit) {
  if (typeof applyEdit === 'function') return applyEdit(current);
  const currentIds = new Set((edited || []).map(it => it.imdbId || it.id));
  return (edited || []).concat((current || []).filter(it => !currentIds.has(it.imdbId || it.id)));
}

// A mixed list is two catalog rows, one for movies and one for shows. A row for a kind the list has no titles of
// only ever says "no items found", so it is added only when that kind has titles. A list with none of either (just
// made, still empty) gets both, so whatever is added first has a row to appear in.
function mixedRowWanted(kind, movies, series) {
  const own = kind === 'movie' ? movies : series;
  const other = kind === 'movie' ? series : movies;
  return !!(own && own.length) || !(other && other.length);
}

// The other half of that: once a mixed list already in the catalog gains its first title of the kind it had no row
// for, the row is added then. The new row is a copy of the one beside it with the other kind's titles.
function addMissingMixedRows(slug, items) {
  if (!slug || !Array.isArray(items)) return;
  const local = (typeof loadLocalCustomLists === 'function') ? loadLocalCustomLists() : {};
  const account = (typeof lastCreatorListsData !== 'undefined' && Array.isArray(lastCreatorListsData)) ? lastCreatorListsData.find((l) => l && l.slug === slug) : null;
  const listType = (account && account.type) || (local[slug] && local[slug].type);
  if (listType !== 'mixed') return;
  const isSeries = (it) => !!it && (it.kind === 'series' || it.type === 'series' || it.type === 'tv' || !!it.showId);
  const have = {};
  let template = null;
  let rowName = '';
  document.querySelectorAll('#lists .entry').forEach((entry) => {
    const urlInput = entry.querySelector('.url');
    if (!urlInput || urlInput.value.indexOf('customlist:v1:') !== 0) return;
    try {
      const p = JSON.parse(urlInput.value.slice('customlist:v1:'.length));
      if (![p.localSlug, p.listSlug, p.creatorSlug, p.slug].includes(slug) || (p.type !== 'movie' && p.type !== 'series')) return;
      have[p.type] = true;
      if (!template) { template = p; rowName = (entry.querySelector('.name') || {}).value || ''; }
    } catch (e) {}
  });
  if (!template || (have.movie && have.series)) return;
  const kind = have.movie ? 'series' : 'movie';
  const titles = items.filter((it) => (kind === 'series') === isSeries(it));
  if (!titles.length) return;
  const payload = Object.assign({}, template, { listId: generateChannelId(), type: kind, items: titles });
  addRow(rowName || mixedRowName(slug), 'customlist:v1:' + JSON.stringify(payload), kind, true, 'Custom Lists');
}
