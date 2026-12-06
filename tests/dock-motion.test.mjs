import assert from 'node:assert/strict';
import test from 'node:test';

const motion = await import('../src/components/navigation/dockMotion.ts').catch(
  () => null,
);
const api = () => {
  assert.ok(motion, 'Dock motion helpers must exist');
  return motion;
};

test('dock drag tracks the finger and resists without wrapping at either edge', () => {
  const { dragPosition, tabCenter } = api();
  const width = 358;
  const first = tabCenter(0, width, 4);
  const last = tabCenter(3, width, 4);
  assert.equal(dragPosition(first, 30, width, 4), first + 30);
  assert.ok(dragPosition(first, -100, width, 4) < first);
  assert.ok(dragPosition(first, -100, width, 4) > first - 24);
  assert.ok(dragPosition(last, 100, width, 4) > last);
  assert.ok(dragPosition(last, 100, width, 4) < last + 24);
});

test('release projects velocity, supports multi-tab travel, and stays bounded', () => {
  const { settleIndex, tabCenter } = api();
  assert.equal(settleIndex(tabCenter(0, 358, 4), 700, 358, 4), 0);
  assert.equal(settleIndex(tabCenter(2, 358, 4), -700, 358, 4), 2);
  assert.equal(settleIndex(tabCenter(3, 358, 4), 5000, 358, 4), 3);
  assert.equal(settleIndex(tabCenter(0, 358, 4), -5000, 358, 4), 0);
  assert.equal(settleIndex(tabCenter(3, 358, 4), 0, 358, 4), 3);
});

test('only a deliberate throw can project across several tabs', () => {
  const { settleIndex, tabCenter } = api();
  const first=tabCenter(0,358,4), slot=(358-16)/4;
  assert.equal(settleIndex(first+slot*0.15,4000,358,4,slot*0.15),1);
  assert.equal(settleIndex(first+slot*0.7,1800,358,4,slot*0.7),3);
  assert.equal(settleIndex(first+slot*0.7,-1800,358,4,slot*0.7),0);
  assert.equal(settleIndex(tabCenter(3,358,4),0,358,4,slot*3),3);
});

test('cancellation and prevented navigation restore the committed selection', () => {
  const { resolveCommit } = api();
  assert.equal(resolveCommit(1, 3, false, false), 3);
  assert.equal(resolveCommit(1, 3, true, false), 1);
  assert.equal(resolveCommit(1, 3, false, true), 1);
});

test('contour is a finite closed silhouette at every tab and intermediate position', () => {
  const { dockOutline, tabCenter, topDisplacement } = api();
  for (const width of [328, 358, 398, 460]) {
    for (let index = 0; index <= 3; index += 0.125) {
      const center = tabCenter(index, width, 4);
      const path = dockOutline(width, center);
      assert.match(path, /^M/);
      assert.match(path, /Z$/);
      assert.doesNotMatch(path, /NaN|Infinity/);
      assert.equal((path.match(/M/g) || []).length, 1);
    }
    assert.equal(topDisplacement(40, 40, 60), 12);
    assert.equal(topDisplacement(20, 40, 60), topDisplacement(60, 40, 60));
    const first = tabCenter(0, width, 4);
    assert.ok(
      Math.abs(
        topDisplacement(0, first, 60) -
          topDisplacement(width, width - first, 60),
      ) < 1e-9,
    );
  }
});

test('contour shoulders and corners have continuous tangent directions', () => {
  const { dockOutline, tabCenter } = api();
  for (const index of [0, 0.5, 1.5, 2.5, 3]) {
    const path = dockOutline(358, tabCenter(index, 358, 4));
    const start = path
      .match(/^M([\d.-]+),([\d.-]+)/)
      .slice(1)
      .map(Number);
    const segments = [...path.matchAll(/C([\d., -]+)/g)]
      .slice(0, 36)
      .map((match) => match[1].trim().split(/[, ]+/).map(Number));
    let previous = start,
      tangent;
    for (const [x1, y1, x2, y2, x, y] of segments) {
      const incoming = [x1 - previous[0], y1 - previous[1]];
      if (tangent) {
        const cosine =
          (incoming[0] * tangent[0] + incoming[1] * tangent[1]) /
          (Math.hypot(...incoming) * Math.hypot(...tangent));
        assert.ok(cosine > 0.998, `Tangent discontinuity at ${previous}`);
      }
      tangent = [x - x2, y - y2];
      previous = [x, y];
    }
  }
});

test('prepared contour geometry preserves every frame exactly', () => {
  const {dockOutline,prepareDockGeometry,tabCenter}=api();
  for(const width of [328,358,398,460]) {
    const geometry=prepareDockGeometry(width);
    for(let tab=0;tab<=3;tab+=0.125) assert.equal(dockOutline(width,tabCenter(tab,width,4),geometry),dockOutline(width,tabCenter(tab,width,4)));
  }
});
