// Read-only browser function. See references/checks.md for Python and Node.js usage.
// Paths describe this DOM snapshot. Boxes and center hits are clues, not tap tests.
((options = {}) => {
  const threshold = Number.isFinite(options?.threshold) && options.threshold > 0
    ? options.threshold : 44;
  const root = document.documentElement;
  const width = root.clientWidth, height = root.clientHeight;
  const scrollWidth = (document.scrollingElement || root).scrollWidth;
  const result = {
    viewport: { width, height, scrollWidth },
    rootOverflowX: Math.max(0, scrollWidth - width),
    threshold, checked: 0, small: [], inlineSmall: [], covered: []
  };
  const actions = [
    'a[href]', 'button', 'input:not([type="hidden"])', 'select', 'textarea', 'summary',
    '[onclick]', '[tabindex]:not([tabindex="-1"])',
    ...['button', 'link', 'tab', 'checkbox', 'radio', 'switch', 'menuitem', 'option',
      'slider', 'combobox'].map(role => '[role="' + role + '"]')
  ].join(',');

  // Do not include IDs, classes, application data, text, or form contents.
  function path(node) {
    const parts = [];
    for (; node && node !== root; node = node.parentElement) {
      let index = 1;
      for (let prev = node.previousElementSibling; prev; prev = prev.previousElementSibling) index++;
      parts.unshift(CSS.escape(node.localName) + ':nth-child(' + index + ')');
    }
    return [':root', ...parts].join(' > ');
  }

  function sample(node) {
    const style = getComputedStyle(node);
    const box = node.getBoundingClientRect();
    if (style.visibility !== 'visible' || style.pointerEvents === 'none' ||
        !box.width || !box.height || box.left < 0 || box.top < 0 ||
        box.right > width || box.bottom > height) return null;
    // Exclude clipped items, including a neighbor intentionally peeking into a carousel.
    for (let el = node; el; el = el.parentElement) {
      const s = getComputedStyle(el);
      if (Number(s.opacity) === 0 || s.contentVisibility === 'hidden') return null;
      if (el === node || el === root || s.display === 'contents' ||
          (s.overflowX === 'visible' && s.overflowY === 'visible')) continue;
      const rect = el.getBoundingClientRect();
      const x = rect.left + el.clientLeft, y = rect.top + el.clientTop;
      if (s.overflowX !== 'visible' && (box.left < x || box.right > x + el.clientWidth)) return null;
      if (s.overflowY !== 'visible' && (box.top < y || box.bottom > y + el.clientHeight)) return null;
    }
    const inline = style.display === 'inline' && node.matches('a,span,label,[role="link"]');
    const hit = document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2);
    return { node, box, inline, hit, size: Math.min(box.width, box.height) };
  }

  for (const target of document.querySelectorAll(actions)) {
    if (target.matches(':disabled') || target.closest('[hidden],[inert],[aria-disabled="true" i]')) continue;
    const labels = target.matches('input[type="radio"],input[type="checkbox"]')
      ? Array.from(target.labels || []).filter(el => !el.closest('[hidden],[inert]')) : [];
    const surfaces = [target, ...labels];
    const visible = surfaces.map(sample).filter(Boolean).sort((a, b) => b.size - a.size);
    if (!visible.length) continue;
    result.checked++;
    // A small checkbox can have a large, directly operable native label.
    const best = visible.find(item => surfaces.some(el => el.contains(item.hit)));
    const { node, box, size, inline, hit } = best || visible[0];
    if (size >= threshold && best) continue;
    const entry = { selector: path(target), width: box.width, height: box.height };
    if (node !== target) entry.label = path(node);
    if (size < threshold) result[inline ? 'inlineSmall' : 'small'].push(entry);
    // Wrapped inline links may have empty space at their bounding-box center.
    if (!best && hit && node.getClientRects().length === 1) {
      result.covered.push({ ...entry, by: path(hit) });
    }
  }
  return result;
})
