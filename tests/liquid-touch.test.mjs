import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import vm from "node:vm";

function node() {
  const handlers = new Map();
  const children = [];
  return {
    children, handlers, style: {}, dataset: {}, parentElement: {},
    addEventListener(type, handle, options) { handlers.set(type, { handle, options }); },
    appendChild(child) { children.push(child); },
    contains(target) { return target === this || children.includes(target); },
    setAttribute() {},
  };
}

function fixture(source, rect = { left: 20, top: 40, width: 280, height: 130 }) {
  const svg = node();
  svg.getBoundingClientRect = () => rect;
  const body = node();
  vm.runInNewContext(source, {
    document: { body, createElementNS: () => node(), getElementsByClassName: () => [svg] },
    window: { requestAnimationFrame: () => 1 },
  });
  const point = (target, x, y, force = .5) => ({ target, clientX: x, clientY: y, pageX: x + 120, pageY: y + 500, force });
  const event = touches => ({ touches, changedTouches: touches, preventDefault() { throw new Error("touch must not block scrolling"); } });
  const read = () => JSON.parse(JSON.stringify(svg.liquidButton.touches));
  return { svg, body, point, event, read };
}

const versions = [
  ["editable", "../btn/babel/index.babel"],
  ["browser", "../btn/js/index.js"],
];
for (const [label, path] of versions) {
  const source = await readFile(new URL(path, import.meta.url), "utf8");

  test(label + " uses passive listeners on the button instead of intercepting the page", () => {
    const { svg, body } = fixture(source);
    for (const event of ["touchstart", "touchmove", "touchend", "touchcancel"]) {
      assert.equal(body.handlers.has(event), false);
      assert.equal(svg.handlers.get(event)?.options?.passive, true);
    }
  });

  test(label + " uses viewport coordinates and matches the button's local units when resized", () => {
    const h = fixture(source, { left: 20, top: 40, width: 140, height: 65 });
    h.svg.liquidButton.touchHandler(h.event([h.point(h.svg, 50, 60)]));
    assert.deepEqual(h.read(), [{ x: 60, y: 40, force: .5 }]);
  });

  test(label + " keeps only contacts that started on the button and preserves the remaining contact", () => {
    const h = fixture(source);
    const inside = h.point(h.svg.children[0], 80, 65);
    const second = h.point(h.svg.children[1], 90, 75, 0);
    const unrelated = h.point(h.body, 70, 65);
    h.svg.handlers.get("touchmove").handle(h.event([inside, unrelated, second]));
    assert.deepEqual(h.read(), [{ x: 60, y: 25, force: .5 }, { x: 70, y: 35, force: 1 }]);
    h.svg.handlers.get("touchend").handle(h.event([second, unrelated]));
    assert.deepEqual(h.read(), [{ x: 70, y: 35, force: 1 }]);
    h.svg.handlers.get("touchcancel").handle(h.event([unrelated]));
    assert.deepEqual(h.read(), []);
  });
}
