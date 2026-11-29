// A mixed list has no catalog of its own in Nuvio, which only knows movie and series catalogs. The Catalogs page
// already shows one as two rows, "(Movies)" and "(Shows)"; a collection sent to Nuvio gets the same two sources,
// both reading the one list (the server filters the list by each source's type).
function splitMixedCollectionLists(lists) {
  const out = [];
  (lists || []).forEach(function (l) {
    if (!l || l.type !== 'mixed') { out.push(l); return; }
    const base = stripMediaSuffix(l.name || '');
    out.push(Object.assign({}, l, { name: base + ' (Movies)', type: 'movie' }));
    out.push(Object.assign({}, l, { name: base + ' (Shows)', type: 'series' }));
  });
  return out;
}
