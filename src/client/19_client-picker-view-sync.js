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

function dropPickerRemovedTile(id, slug) {
  const tile = window._selectListModalSourceTile;
  if (!tile || !slug || !tile.isConnected) return;
  const card = (tile.closest && tile.closest('.live-preview-poster-card, .list-card-mini-poster-tile')) || tile;
  const xBtn = card.querySelector && card.querySelector('.cw-remove-btn[data-remove-type="custom"]');
  if (!xBtn || xBtn.dataset.removeSlug !== slug) return;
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
  const targetId = String(xBtn.dataset.removeId || id);
  Object.keys(cache).forEach((key) => {
    if (key.indexOf(slug) !== -1 && cache[key] && Array.isArray(cache[key].sample)) {
      cache[key].sample = cache[key].sample.filter((it) => it && String(it.id || it.imdbId) !== targetId);
    }
  });
}
