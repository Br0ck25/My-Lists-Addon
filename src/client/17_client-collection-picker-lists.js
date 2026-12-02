// The account's own lists for the collection folder picker. Signed in, a custom list lives on the account
// (lastCreatorListsData), not in this browser's local copy, so reading only the local lists left a mixed list made
// there out of "Add lists into this folder". A list already picked up from the local copy is not listed twice.
const COLLECTION_PICKER_SKIP_SLUGS = ['watch-history', 'continue-watching', 'airing-next'];

function collectionPickerCreatorLists(addToList) {
  if (typeof lastCreatorListsData === 'undefined' || !Array.isArray(lastCreatorListsData)) return;
  const local = (typeof loadLocalCustomLists === 'function') ? loadLocalCustomLists() : {};
  const owner = (typeof activeCreator !== 'undefined' && activeCreator) ? activeCreator.creatorName : undefined;
  lastCreatorListsData.forEach(function (l) {
    if (!l || !l.slug || !l.name || COLLECTION_PICKER_SKIP_SLUGS.indexOf(l.slug) !== -1 || local[l.slug]) return;
    const url = 'customlist:v1:' + JSON.stringify({ listId: l.slug, creatorSlug: l.slug, creatorOwner: owner, type: l.type || 'movie', items: l.items || [] });
    addToList('Your Custom Lists', l.name, url, l.type || 'movie');
  });
}

// A list in a folder is read from the server each time Nuvio opens it, and the server can only read the CURRENT copy of
// a list it can name: the account's list by its slug (creatorSlug) or this browser's by localSlug. A list picked from
// the local copy used to go into the folder as just its items at that moment, with no name for the list, so adding or
// removing titles afterwards never reached the folder. These are the fields that give it one.
function collectionListIdentityFields(slug) {
  const out = { localSlug: slug };
  const onAccount = typeof lastCreatorListsData !== 'undefined' && Array.isArray(lastCreatorListsData) &&
    lastCreatorListsData.some(function (l) { return l && l.slug === slug; });
  if (onAccount && typeof activeCreator !== 'undefined' && activeCreator && activeCreator.creatorName) {
    out.creatorSlug = slug;
    out.creatorOwner = activeCreator.creatorName;
  }
  return out;
}

// A folder's list stored before that, given its identity on the way to Nuvio. Only a list that is one of this
// account's own is touched (matched by the id the picker stored, which is the list's slug); a copy of someone else's
// list, an import or a chart is left exactly as it was. catalogId is fixed first, from the url as stored, because the
// folder and the manifest address the list by it and it is otherwise derived from the very url being changed here.
function collectionListWithIdentity(l) {
  if (!l || typeof l.url !== 'string' || l.url.indexOf('customlist:v1:') !== 0) return l;
  let payload = null;
  try { payload = JSON.parse(l.url.slice('customlist:v1:'.length)); } catch (e) { return l; }
  if (!payload || typeof payload !== 'object' || payload.creatorSlug || payload.localSlug || payload.liveToken) return l;
  const slug = String(payload.listSlug || payload.slug || payload.listId || '');
  if (!slug || COLLECTION_PICKER_SKIP_SLUGS.indexOf(slug) !== -1) return l;
  const local = (typeof loadLocalCustomLists === 'function') ? loadLocalCustomLists() : {};
  const identity = collectionListIdentityFields(slug);
  if (!local[slug] && !identity.creatorSlug) return l;
  return Object.assign({}, l, {
    catalogId: l.catalogId || (typeof slugify === 'function' ? slugify(l.url) : ''),
    url: 'customlist:v1:' + JSON.stringify(Object.assign({}, payload, identity))
  });
}

// What the folder's poster strip is drawn from: the list as it is now, where this browser knows the list. Display
// only -- the stored url, and with it the folder, is not touched.
function collectionListPreviewUrl(stored) {
  // The list as Nuvio is sent it: a list stored before lists were named gets its name here, so it is read live too.
  const l = collectionListWithIdentity(stored);
  if (!l || typeof l.url !== 'string' || l.url.indexOf('customlist:v1:') !== 0) return (l && l.url) || '';
  let payload = null;
  try { payload = JSON.parse(l.url.slice('customlist:v1:'.length)); } catch (e) { return l.url; }
  const slug = payload && String(payload.creatorSlug || payload.localSlug || '');
  if (!slug) return l.url;
  const local = (typeof loadLocalCustomLists === 'function') ? loadLocalCustomLists() : {};
  const account = (typeof lastCreatorListsData !== 'undefined' && Array.isArray(lastCreatorListsData)) ? lastCreatorListsData.find(function (x) { return x && x.slug === slug; }) : null;
  const live = (account && Array.isArray(account.items)) ? account.items : (local[slug] && Array.isArray(local[slug].items) ? local[slug].items : null);
  if (!live) return l.url;
  const isSeries = function (it) { return !!it && (it.kind === 'series' || it.type === 'series' || it.type === 'tv' || !!it.showId); };
  const items = l.type === 'series' ? live.filter(isSeries) : (l.type === 'movie' ? live.filter(function (it) { return !isSeries(it); }) : live);
  return 'customlist:v1:' + JSON.stringify(Object.assign({}, payload, { items: items }));
}
