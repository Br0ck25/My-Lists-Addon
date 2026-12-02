// The Add / Remove from Lists picker and the list page behind it.
//
// The picker changes and saves the list, but nothing told the list page open behind it, so the title's tile stayed
// on screen (and in that page's cached copy, which is what coming back to the list shows) until the page was
// reloaded. The tile's own red x does this itself; the picker did not.
//
// The picker remembers the poster it was opened from. When it takes the title out of a list, and that poster sits in
// that list's own page (its red x names the list), the tile goes and the cached copy loses the title. A poster on a
// search result, a Discover row or another list is left alone: the title is still in the lists it is shown for.
function notePickerSourceTile(tile) {
  window._selectListModalSourceTile = tile || null;
}

// The poster card showing this title in this list's own page, with the red x that names the list. The poster the
// picker was opened from if it is one; otherwise looked up in the open list page, because a picker opened from the
// title's details page has no poster of its own to remember.
function pickerListCardFor(id, slug) {
  const bare = (v) => String(v || '').replace(/^tmdb:/, '');
  const cardSel = '.live-preview-poster-card, .list-card-mini-poster-tile';
  const tile = window._selectListModalSourceTile;
  if (tile && tile.isConnected) {
    const card = (tile.closest && tile.closest(cardSel)) || tile;
    const x = card.querySelector && card.querySelector('.cw-remove-btn[data-remove-type="custom"]');
    if (x && x.dataset.removeSlug === slug) return { card: card, x: x };
  }
  const grid = document.getElementById('detailGrid');
  const buttons = grid ? Array.from(grid.querySelectorAll('.cw-remove-btn[data-remove-type="custom"]')) : [];
  const x = buttons.find((b) => b.dataset.removeSlug === slug && bare(b.dataset.removeId) === bare(id));
  return x ? { card: x.closest(cardSel), x: x } : null;
}

function dropPickerRemovedTile(id, slug) {
  forgetItemInListPageUrl(slug, id);
  const found = slug ? pickerListCardFor(id, slug) : null;
  if (!found || !found.card) return;
  const card = found.card;
  card.style.opacity = '0';
  card.style.transform = 'scale(0.85)';
  card.style.transition = 'all 0.2s ease';
  setTimeout(() => {
    if (card.parentNode) card.parentNode.removeChild(card);
    const grid = document.getElementById('detailGrid');
    const remaining = grid ? grid.querySelectorAll('.live-preview-poster-card').length : 0;
    if (typeof window._updateListDetailsItemCount === 'function') window._updateListDetailsItemCount(remaining);
  }, 200);
  const cache = window._listPreloadedCache || {};
  const targetId = String(found.x.dataset.removeId || id);
  Object.keys(cache).forEach((key) => {
    if (key.indexOf(slug) !== -1 && cache[key] && Array.isArray(cache[key].sample)) {
      cache[key].sample = cache[key].sample.filter((it) => it && String(it.id || it.imdbId) !== targetId);
    }
  });
}

// The list page's own address. Opening a custom list puts a snapshot of its items in the address (#/list?...&url=
// customlist:v1:{items}) and in the history entry, and a hard refresh opens the list from that snapshot -- before
// the account's lists have loaded to say otherwise. A title taken out of the list has to come out of the snapshot
// too, or the refresh brings it back while the list itself, and the picker, say it is gone.
function forgetItemInListPageUrl(slug, id) {
  try {
    const state = history.state;
    if (!slug || !state || state.view !== 'list' || String(state.listUrl || '').indexOf('customlist:v1:') !== 0) return;
    const payload = JSON.parse(state.listUrl.slice('customlist:v1:'.length));
    if (![payload.localSlug, payload.listSlug, payload.creatorSlug, payload.slug].includes(slug) || !Array.isArray(payload.items)) return;
    const bare = (v) => String(v || '').replace(/^tmdb:/, '');
    payload.items = payload.items.filter((it) => !it || (bare(it.id) !== bare(id) && bare(it.imdbId) !== bare(id)));
    const listUrl = 'customlist:v1:' + JSON.stringify(payload);
    const safeUrl = listUrl.length < 1500 ? listUrl : '';
    let address = location.pathname + (location.search || '') + (location.hash || '');
    if ((location.hash || '').indexOf('#/list?') === 0) {
      const params = new URLSearchParams(location.hash.slice('#/list?'.length));
      params.set('url', safeUrl);
      address = location.pathname + (location.search || '') + '#/list?' + params.toString();
    }
    history.replaceState(Object.assign({}, state, { listUrl: safeUrl }), '', address);
    window._currentListDetailsKey = (state.name || '') + '::' + (state.type || '') + '::' + safeUrl;
  } catch (e) {}
}
