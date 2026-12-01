// Folder order inside a collection. Folders go to Nuvio in the order they are stored, so moving one is a swap with its
// neighbour in the same collection.
//
// Streaming Services is shown in the standard order (groupCollectionFolders sorts it) until the person moves a folder.
// The first move writes that order into storage and sets the flag below, after which the stored order is the order.
const COLLECTION_FOLDER_ORDER_KEY = 'myListAddon:collectionFolderOrderCustom';

function collectionFolderOrderIsCustom() {
  try { return localStorage.getItem(COLLECTION_FOLDER_ORDER_KEY) === '1'; } catch (e) { return false; }
}

// Storage reordered so each collection's folders sit, in the order shown, in the slots that collection already held.
function collectionFoldersInShownOrder(collections) {
  const out = collections.slice();
  groupCollectionFolders(collections).forEach(function (group) {
    const slots = [];
    out.forEach(function (f, i) { if (f && collectionGroupInfo(f).id === group.id) slots.push(i); });
    slots.forEach(function (slot, k) { out[slot] = group.folders[k]; });
  });
  return out;
}

function collectionFolderNeighbour(collections, id, delta) {
  const at = collections.findIndex(function (f) { return f && f.id === id; });
  if (at < 0) return -1;
  const groupId = collectionGroupInfo(collections[at]).id;
  for (let i = at + delta; i >= 0 && i < collections.length; i += delta) {
    if (collections[i] && collectionGroupInfo(collections[i]).id === groupId) return i;
  }
  return -1;
}

function moveCollectionFolder(id, delta) {
  const collections = collectionFoldersInShownOrder(loadCustomCollections());
  const at = collections.findIndex(function (f) { return f && f.id === id; });
  const to = collectionFolderNeighbour(collections, id, delta < 0 ? -1 : 1);
  if (at < 0 || to < 0) return false;
  const moved = collections[at];
  collections[at] = collections[to];
  collections[to] = moved;
  try { localStorage.setItem(COLLECTION_FOLDER_ORDER_KEY, '1'); } catch (e) {}
  saveCustomCollections(collections);
  renderCustomCollections();
  return true;
}
window.moveCollectionFolder = moveCollectionFolder;

// The two buttons for one folder's row.
function folderMoveButtonsHtml(group, col) {
  const at = group.folders.indexOf(col);
  const button = function (delta, label, off) {
    return '<button type="button" class="lc-btn secondary" data-act="moveCollectionFolder" data-act-args="' + appActArgs([col.id, delta]) + '"' +
      ' aria-label="' + label + ' ' + escapeAttr(col.name || 'folder') + '"' + (off ? ' disabled' : '') + '>' + label + '</button>';
  };
  return button(-1, 'Move up', at <= 0) + button(1, 'Move down', at < 0 || at >= group.folders.length - 1);
}

// Drag to reorder. idsByGroup: collection id -> its folder ids in the order the page now shows them. Only a list that
// names exactly the folders the collection holds is applied.
function applyCollectionFolderDrag(idsByGroup) {
  const collections = collectionFoldersInShownOrder(loadCustomCollections());
  let changed = false;
  Object.keys(idsByGroup || {}).forEach(function (groupId) {
    const slots = [];
    collections.forEach(function (f, i) { if (f && collectionGroupInfo(f).id === groupId) slots.push(i); });
    const ids = idsByGroup[groupId] || [];
    const held = slots.map(function (i) { return collections[i]; });
    const next = ids.map(function (id) { return held.find(function (f) { return f.id === id; }); });
    if (next.length !== held.length || next.some(function (f) { return !f; })) return;
    slots.forEach(function (slot, k) {
      if (collections[slot] !== next[k]) changed = true;
      collections[slot] = next[k];
    });
  });
  if (!changed) return false;
  try { localStorage.setItem(COLLECTION_FOLDER_ORDER_KEY, '1'); } catch (e) {}
  saveCustomCollections(collections);
  renderCustomCollections();
  return true;
}

// What the page shows after a drag: each collection's folder ids, top to bottom.
function collectionFolderDragOrderFromPage() {
  const out = {};
  document.querySelectorAll('#myCustomCollectionsResult details[data-collection-group]').forEach(function (group) {
    out[group.getAttribute('data-collection-group')] = Array.prototype.map.call(group.querySelectorAll('.list-card[data-collection-id]'), function (card) { return card.getAttribute('data-collection-id'); });
  });
  return out;
}

// The grip at the left of a folder card. Binds the drag helper to the list the first time a card is drawn (the list's
// own element is never replaced, only what is inside it, so one binding lasts).
function folderDragHandleHtml() {
  const box = document.getElementById('myCustomCollectionsResult');
  if (box && typeof createSortableList === 'function') {
    createSortableList(box, {
      itemSelector: '.list-card[data-collection-id]',
      handleSelector: '.collection-folder-drag-handle',
      dragClass: 'dragging',
      onReorder: function () { applyCollectionFolderDrag(collectionFolderDragOrderFromPage()); }
    });
  }
  return '<span class="drag-handle-list collection-folder-drag-handle" title="Drag to reorder" data-act="appActNothing" data-act-stop><svg viewBox="0 0 10 16" width="10" height="16" fill="currentColor" aria-hidden="true" style="pointer-events:none; display:block;"><circle cx="2" cy="2" r="1.5"/><circle cx="2" cy="8" r="1.5"/><circle cx="2" cy="14" r="1.5"/><circle cx="8" cy="2" r="1.5"/><circle cx="8" cy="8" r="1.5"/><circle cx="8" cy="14" r="1.5"/></svg></span>';
}

// Drag to reorder the lists inside a folder ("View Lists"). The lists go to Nuvio in the order the folder holds them,
// so the order shown is the order stored. order: the lists' positions before the drag, in the order the page now
// shows them. Anything that is not exactly a reshuffle of the folder's own lists is ignored.
function applyCollectionListDrag(folderId, order) {
  const collections = loadCustomCollections();
  const col = collections.find(function (f) { return f && f.id === folderId; });
  if (!col || !Array.isArray(col.lists) || !Array.isArray(order) || order.length !== col.lists.length) return false;
  const seen = {};
  for (let i = 0; i < order.length; i++) {
    if (!(order[i] >= 0 && order[i] < col.lists.length) || seen[order[i]]) return false;
    seen[order[i]] = true;
  }
  if (order.every(function (from, to) { return from === to; })) return false;
  col.lists = order.map(function (from) { return col.lists[from]; });
  saveCustomCollections(collections);
  renderCustomCollections();
  return true;
}

function collectionListDragOrderFromPage(listsBox) {
  return Array.prototype.filter.call(listsBox.children, function (card) { return card.hasAttribute('data-collection-list-index'); })
    .map(function (card) { return Number(card.getAttribute('data-collection-list-index')); });
}

// Each folder's list of lists is drawn afresh with the page, so it is bound after every draw.
function bindCollectionListDrag(box) {
  if (!box || typeof createSortableList !== 'function') return;
  box.querySelectorAll('[data-collection-folder-lists]').forEach(function (listsBox) {
    createSortableList(listsBox, {
      itemSelector: '.list-card[data-collection-list-index]',
      handleSelector: '.collection-list-drag-handle',
      dragClass: 'dragging',
      onReorder: function () { applyCollectionListDrag(listsBox.getAttribute('data-collection-folder-lists'), collectionListDragOrderFromPage(listsBox)); }
    });
  });
}

function listDragHandleHtml() {
  return '<span class="drag-handle-list collection-list-drag-handle" title="Drag to reorder" data-act="appActNothing" data-act-stop><svg viewBox="0 0 10 16" width="10" height="16" fill="currentColor" aria-hidden="true" style="pointer-events:none; display:block;"><circle cx="2" cy="2" r="1.5"/><circle cx="2" cy="8" r="1.5"/><circle cx="2" cy="14" r="1.5"/><circle cx="8" cy="2" r="1.5"/><circle cx="8" cy="8" r="1.5"/><circle cx="8" cy="14" r="1.5"/></svg></span>';
}
