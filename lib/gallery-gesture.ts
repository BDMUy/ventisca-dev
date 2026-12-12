export interface GalleryPointer {
  pointerId: number;
  x: number;
  y: number;
}

export function getGallerySwipe(start: GalleryPointer, end: GalleryPointer): -1 | 0 | 1 {
  if (start.pointerId !== end.pointerId) return 0;
  const horizontal = start.x - end.x;
  const vertical = start.y - end.y;
  if (Math.abs(horizontal) <= 42 || Math.abs(horizontal) <= Math.abs(vertical) * 1.5) return 0;
  return horizontal > 0 ? 1 : -1;
}
