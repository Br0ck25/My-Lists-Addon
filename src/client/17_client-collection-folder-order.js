// Folder order inside a collection. Folders go to Nuvio in the order they are stored, so moving one is a swap with its
// neighbour in the same collection. The Streaming Services collection keeps its fixed order (groupCollectionFolders
// sorts it), so it gets no buttons.
function collectionFolderOrderIsFixed(group) {
  return !!group && group.id === 'col_mylists_streaming_services';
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
  const collections = loadCustomCollections();
  const at = collections.findIndex(function (f) { return f && f.id === id; });
  const to = collectionFolderNeighbour(collections, id, delta < 0 ? -1 : 1);
  if (at < 0 || to < 0) return false;
  const moved = collections[at];
  collections[at] = collections[to];
  collections[to] = moved;
  saveCustomCollections(collections);
  renderCustomCollections();
  return true;
}
window.moveCollectionFolder = moveCollectionFolder;

// The two buttons for one folder's row; empty where the order is fixed.
function folderMoveButtonsHtml(group, col) {
  if (collectionFolderOrderIsFixed(group)) return '';
  const at = group.folders.indexOf(col);
  const button = function (delta, label, off) {
    return '<button type="button" class="lc-btn secondary" data-act="moveCollectionFolder" data-act-args="' + appActArgs([col.id, delta]) + '"' +
      ' aria-label="' + label + ' ' + escapeAttr(col.name || 'folder') + '"' + (off ? ' disabled' : '') + '>' + label + '</button>';
  };
  return button(-1, 'Move up', at <= 0) + button(1, 'Move down', at < 0 || at >= group.folders.length - 1);
}
