/**
A photo that is drawn on a canvas and read back from it, to change its colors or to save the result. With
`IMMICH_S3_SERVE_MODE=redirect` it comes from the bucket's own origin, and without asking for CORS the browser would show
it but refuse to give any of the canvas back.

Waits for the photo to load, not for `decode()`: a busy Chromium refuses to decode some photos ahead that it draws fine.
*/
export const loadImageForCanvas = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.addEventListener('load', () => resolve(image));
    image.addEventListener('error', () => reject(new Error(`Could not load ${src}`)));
    image.crossOrigin = 'anonymous';
    image.src = src;
  });
