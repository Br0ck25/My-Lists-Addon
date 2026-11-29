// The two catalog rows of a mixed list are named "<list name> (Movies)" and "<list name> (Shows)". A list that already
// ends in one of those words (renamed that way, or copied from a row) must not get a second suffix on top.
function mixedRowName(name, kind) {
  return stripMediaSuffix(name || '') + (kind === 'series' ? ' (Shows)' : ' (Movies)');
}
