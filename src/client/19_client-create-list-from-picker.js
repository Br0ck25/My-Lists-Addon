// "+ Create New List" inside the picker. The title being added rides along to
// the create dialog from here and only from here: it used to be read from
// _selectListModalCurrentItem, which opening the picker sets and nothing
// clears, so a list created later from the Lists tab came out holding
// whichever title was last opened in the picker. openCreateListModal clears
// the hand-over first, so this has to set it after.
function openCreateListFromPicker() {
  const pending = window._selectListModalCurrentItem || null;
  closeSelectListModal();
  if (typeof openCreateListModal === 'function') openCreateListModal();
  window._createListPendingItem = pending;
}
window.openCreateListFromPicker = openCreateListFromPicker;

// One row per list in Add / Remove from Lists. The catalog rows, this browser's saved lists and the account's lists are
// three views of the same lists, and only the last two were checked against what was already there -- two catalog rows
// for one list (an account that had synced the list down twice, a list added to the config again) put it in the picker
// once per row. A row is skipped when its list, by slug or by name, is already in.
function pickerAddList(lists, entry) {
  const name = String(entry.name || '').trim().toLowerCase();
  if (lists.some(function (c) { return (entry.slug && c.slug === entry.slug) || (name && String(c.name || '').trim().toLowerCase() === name); })) return;
  lists.push(entry);
}
