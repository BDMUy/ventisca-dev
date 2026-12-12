import test from 'node:test';
import assert from 'node:assert/strict';
import { getGallerySwipe } from '../lib/gallery-gesture.ts';

const start = { pointerId: 1, x: 200, y: 200 };
const cases = [
  ['a left swipe advances the gallery', { pointerId: 1, x: 110, y: 205 }, 1],
  ['a right swipe returns to the previous image', { pointerId: 1, x: 290, y: 205 }, -1],
  ['a tap with a little finger movement keeps the current image', { pointerId: 1, x: 195, y: 202 }, 0],
  ['vertical page scrolling does not change the image', { pointerId: 1, x: 150, y: 80 }, 0],
  ['a diagonal page scroll does not change the image', { pointerId: 1, x: 110, y: 105 }, 0],
  ['a second finger cannot complete the first finger gesture', { pointerId: 2, x: 90, y: 200 }, 0],
  ['a short horizontal adjustment is not a swipe', { pointerId: 1, x: 170, y: 200 }, 0],
];

for (const [name, end, expected] of cases) {
  test(name, () => assert.equal(getGallerySwipe(start, end), expected));
}
