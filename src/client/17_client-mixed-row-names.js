// The two catalog rows of a mixed list (one movie, one series) are named after the list alone; the row's type label
// ("- Movies" / "- Series") already tells them apart. A name that still ends in "(Movies)" or "(Shows)" -- renamed that
// way, or copied from an older row -- is cleaned so no suffix is ever shown or stacked.
function mixedRowName(name) {
  return stripMediaSuffix(name || '');
}
