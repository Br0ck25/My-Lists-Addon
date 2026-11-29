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
