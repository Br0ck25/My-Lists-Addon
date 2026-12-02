// Catalog rows: merging a sync pull with removals the server has not heard of.
//
// loadCreatorSync rebuilds the catalog rows from the server's copy. It kept
// every row that exists only here (an add not yet saved) but nothing stood
// for the opposite case: a row removed here whose removal had not reached the
// server yet. The server still lists it, so the pull put it straight back --
// the 409 recovery after two pushes overlapped, or the minute poll, landing
// between a click on Remove and the debounced save.
//
// So the pull is a three-way merge. Base: the rows the server last held as far
// as this browser knows (what it last loaded or last saved). Local: the rows on
// screen. Remote: what the server sends now. A row in the base but not on
// screen was removed here since, and is left out of the remote rows; rows only
// the remote has (another device's adds) still come through.
//
// Counted, not a set: two rows can share a url and type, and removing one of
// them must not take both.
let syncedRowCounts = null;
let syncedRowsAccount = '';

function syncRowKey(row) {
  return String((row && row.type) || '') + '|' + String((row && row.url) || '').trim();
}

function countSyncRows(rows) {
  const counts = new Map();
  (Array.isArray(rows) ? rows : []).forEach((row) => {
    if (!row || !row.url) return;
    const key = syncRowKey(row);
    counts.set(key, (counts.get(key) || 0) + 1);
  });
  return counts;
}

// Called with the rows the server is now known to hold: after a load that
// adopted them, and after a save the server accepted.
function rememberSyncedRows(rows) {
  syncedRowCounts = Array.isArray(rows) ? countSyncRows(rows) : null;
  syncedRowsAccount = (typeof activeCreator !== 'undefined' && activeCreator) ? activeCreator.creatorName : '';
}

// serverRows without the rows removed here since the base. "removed" is how
// many were left out, so the caller knows the server needs a save to catch up.
function mergeServerRowsWithLocalRemovals(serverRows, localRows) {
  if (!Array.isArray(serverRows) || !syncedRowCounts) return { rows: serverRows, removed: 0 };
  // Another account signed in on this browser since: its base is not ours.
  if (!activeCreator || activeCreator.creatorName !== syncedRowsAccount) return { rows: serverRows, removed: 0 };
  const local = countSyncRows(localRows);
  const toDrop = new Map();
  syncedRowCounts.forEach((had, key) => {
    const gone = had - (local.get(key) || 0);
    if (gone > 0) toDrop.set(key, gone);
  });
  if (!toDrop.size) return { rows: serverRows, removed: 0 };
  let removed = 0;
  const rows = serverRows.filter((row) => {
    if (!row || !row.url) return true;
    const key = syncRowKey(row);
    const left = toDrop.get(key) || 0;
    if (left <= 0) return true;
    toDrop.set(key, left - 1);
    removed++;
    return false;
  });
  return { rows, removed };
}

// Replaces the catalog rows with the server's, minus rows removed here and not
// yet saved, plus rows that exist only here. Moved out of loadCreatorSync.
function rebuildCatalogRowsFromSync(serverRows) {
  suppressSave = true;
  const currentEntries = (typeof collectEntries === 'function') ? collectEntries() : [];
  const merged = mergeServerRowsWithLocalRemovals(serverRows, currentEntries);
  const newLocalEntries = currentEntries.filter(cur => {
    if (!cur || !cur.url) return false;
    const curUrl = String(cur.url).trim();
    return !(serverRows || []).some(s => s && String(s.url).trim() === curUrl && s.type === cur.type);
  });
  document.getElementById('lists').innerHTML = '';
  if (Array.isArray(serverRows)) {
    restoreRows(merged.rows);
    rememberSyncedRows(serverRows);
  }
  if (newLocalEntries.length) {
    restoreRows(newLocalEntries);
  }
  renumber();
  suppressSave = false;
  // The server still has what was removed here: it needs a save to catch up.
  if (merged.removed) scheduleCreatorSyncSave();
}
