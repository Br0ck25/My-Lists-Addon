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
