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
