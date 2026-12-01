// The movement half of createSortableList (16_client-row-core.js): where a dragged row goes, how the rows it displaces
// slide aside, and how the row follows the pointer. None of it holds state; the drag keeps that.
const SORTABLE_FLIP_MAX_ROWS = 150; // beyond this, measuring every row on every step costs more than the animation is worth
const SORTABLE_FLIP_MS = 160;

function sortableNextItem(el, itemSelector) {
  let n = el.nextElementSibling;
  while (n && !n.matches(itemSelector)) n = n.nextElementSibling;
  return n;
}

// Runs a DOM move so that what it displaces slides to its new place instead of jumping (FLIP). Animations still
// running are cancelled after the "before" measurement, which includes where they had got to, so a row pushed twice
// in quick succession carries on from where it is on screen rather than snapping back first.
function sortableMoveRows(items, move) {
  const before = items.length > SORTABLE_FLIP_MAX_ROWS ? null : items.map(function (el) { return el.getBoundingClientRect(); });
  if (before) items.forEach(function (el) { if (typeof el.getAnimations === 'function') el.getAnimations().forEach(function (a) { a.cancel(); }); });
  move();
  if (!before) return;
  for (let i = 0; i < items.length; i++) {
    if (typeof items[i].animate !== 'function') return;
    const after = items[i].getBoundingClientRect();
    sortableGlide(items[i], before[i].left - after.left, before[i].top - after.top);
  }
}

// Slides a row from an offset back to where it is. "translate" is used rather than "transform": the .dragging rule
// scales the row (with !important for poster cards), and the two compose.
function sortableGlide(el, dx, dy) {
  if (!dx && !dy) return;
  if (typeof el.animate !== 'function') return;
  el.animate([{ translate: dx + 'px ' + dy + 'px' }, { translate: '0px 0px' }], { duration: SORTABLE_FLIP_MS, easing: 'cubic-bezier(0.2, 0, 0, 1)' });
}

// A grid is placed by what the pointer is OVER. The row-by-row placement below only makes sense for a single column;
// used on a grid it threw the card to the start of a row whenever the pointer was over its own slot or a gap, which
// is what made grids so hard to drop where you meant.
function sortablePlaceInGrid(parent, active, items, x, y, itemSelector) {
  let target = null;
  for (const child of items) {
    const box = child.getBoundingClientRect();
    if (x >= box.left && x <= box.right && y >= box.top && y <= box.bottom) { target = child; break; }
  }
  if (target) {
    // Entering a card takes its place: after it when the dragged card is currently before it, ahead of it when after.
    // Once swapped, the pointer is over the dragged card's own new slot, so it stays put.
    if (target.compareDocumentPosition(active) & Node.DOCUMENT_POSITION_FOLLOWING) {
      if (target.previousElementSibling !== active && sortableNextItem(active, itemSelector) !== target) {
        sortableMoveRows(items, function () { parent.insertBefore(active, target); });
      }
    } else if (target.nextElementSibling !== active) {
      sortableMoveRows(items, function () { parent.insertBefore(active, target.nextSibling); });
    }
    return;
  }
  // Over nothing: past either end of the grid is the start or the end, anywhere else (a gap, its own slot) no change.
  const first = items[0];
  const last = items[items.length - 1];
  if (!first || !last) return;
  if (y < first.getBoundingClientRect().top && sortableNextItem(active, itemSelector) !== first && active.previousElementSibling) {
    sortableMoveRows(items, function () { parent.insertBefore(active, first); });
  } else if (y > last.getBoundingClientRect().bottom && !(last.compareDocumentPosition(active) & Node.DOCUMENT_POSITION_FOLLOWING)) {
    sortableMoveRows(items, function () { parent.appendChild(active); });
  }
}

// A single column: the row goes ahead of the first row whose middle is below the pointer.
function sortablePlaceInColumn(parent, active, items, y, itemSelector) {
  let afterEl = null;
  let closest = -Infinity;
  for (const child of items) {
    const box = child.getBoundingClientRect();
    const offset = y - box.top - box.height / 2;
    if (offset < 0 && offset > closest) { closest = offset; afterEl = child; }
  }
  if (afterEl == null) {
    // After every other row -- already there if the last one comes before it.
    const last = items[items.length - 1];
    if (last && !(last.compareDocumentPosition(active) & Node.DOCUMENT_POSITION_FOLLOWING)) {
      sortableMoveRows(items, function () { parent.appendChild(active); });
    }
  } else if (sortableNextItem(active, itemSelector) !== afterEl) {
    sortableMoveRows(items, function () { parent.insertBefore(active, afterEl); });
  }
}

// The dragged row follows the pointer instead of only hopping between slots. slide is how far it is already slid from
// its slot; the new slide that puts the point it was grabbed by under the pointer is returned.
function sortableSlideTo(active, slide, grab, pointer, axis) {
  const r = active.getBoundingClientRect();
  const next = {
    x: axis === 'y' ? 0 : pointer.x - grab.x - (r.left - slide.x),
    y: pointer.y - grab.y - (r.top - slide.y)
  };
  active.style.translate = next.x + 'px ' + next.y + 'px';
  return next;
}

// Takes hold of a row: where in it the pointer is holding it, and what it takes to lift it over its neighbours. The
// styles it had are returned so sortableLetGo can put them back.
function sortableLift(item, pointerX, pointerY) {
  const box = item.getBoundingClientRect();
  const prev = { position: item.style.position, zIndex: item.style.zIndex, willChange: item.style.willChange, pointerEvents: item.style.pointerEvents };
  if (getComputedStyle(item).position === 'static') item.style.position = 'relative';
  item.style.zIndex = '50';
  item.style.willChange = 'translate';
  item.style.pointerEvents = 'none';
  return { prev: prev, grab: { x: Math.min(Math.max(pointerX - box.left, 0), box.width), y: Math.min(Math.max(pointerY - box.top, 0), box.height) } };
}

// Lets go of it: from where it is shown, back into its slot.
function sortableLetGo(item, prev, dragClass) {
  const shown = item.getBoundingClientRect();
  item.style.translate = '';
  Object.assign(item.style, prev);
  item.classList.remove(dragClass);
  const slot = item.getBoundingClientRect();
  sortableGlide(item, shown.left - slot.left, shown.top - slot.top);
}
