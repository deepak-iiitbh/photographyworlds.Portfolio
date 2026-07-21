export interface OptimizedImageVariants {
  thumbnail: Blob;
  medium: Blob;
  large: Blob;
  original: Blob;
}

export interface ImageDimension {
  width: number;
  height: number;
  aspectRatio: 'portrait' | 'landscape' | 'square' | 'tall';
}

/**
 * Extracts the dimensions and computes aspect ratio type of an image File.
 */
export function getImageDimensions(file: File): Promise<ImageDimension> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const width = img.naturalWidth;
        const height = img.naturalHeight;
        const ratio = width / height;

        let aspectRatio: 'portrait' | 'landscape' | 'square' | 'tall' = 'square';
        if (ratio < 0.6) {
          aspectRatio = 'tall';
        } else if (ratio < 0.95) {
          aspectRatio = 'portrait';
        } else if (ratio > 1.05) {
          aspectRatio = 'landscape';
        }

        resolve({ width, height, aspectRatio });
      };
      img.onerror = reject;
      img.src = e.target?.result as string;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/**
 * Resizes and compresses an image client-side, returning WebP Blobs for responsive sizes.
 */
export async function generateResponsiveVariants(file: File): Promise<OptimizedImageVariants> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const originalWidth = img.naturalWidth;
        const originalHeight = img.naturalHeight;
        const aspect = originalWidth / originalHeight;

        const targetWidths = {
          thumbnail: 400,
          medium: 800,
          large: 1600,
          original: originalWidth
        };

        const result: Partial<OptimizedImageVariants> = {};

        const resize = (targetWidth: number, quality: number): Promise<Blob> => {
          return new Promise((res, rej) => {
            const width = Math.min(targetWidth, originalWidth);
            const height = Math.round(width / aspect);

            const canvas = document.createElement('canvas');
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');

            if (!ctx) {
              rej(new Error('Could not get 2D context from canvas'));
              return;
            }

            // Apply high-quality resizing interpolation
            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = 'high';
            ctx.drawImage(img, 0, 0, width, height);

            canvas.toBlob(
              (blob) => {
                if (blob) {
                  res(blob);
                } else {
                  rej(new Error('Canvas to Blob conversion failed'));
                }
              },
              'image/webp',
              quality
            );
          });
        };

        Promise.all([
          resize(targetWidths.thumbnail, 0.80).then(b => result.thumbnail = b),
          resize(targetWidths.medium, 0.82).then(b => result.medium = b),
          resize(targetWidths.large, 0.85).then(b => result.large = b),
          resize(targetWidths.original, 0.90).then(b => result.original = b),
        ])
          .then(() => {
            resolve(result as OptimizedImageVariants);
          })
          .catch(reject);
      };
      img.onerror = reject;
      img.src = e.target?.result as string;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/**
 * Optimizes a single image (e.g. Cover or Hero) to a high-quality WebP.
 */
export async function optimizeSingleImage(file: File, targetWidth = 1920, quality = 0.85): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const originalWidth = img.naturalWidth;
        const originalHeight = img.naturalHeight;
        const aspect = originalWidth / originalHeight;

        const width = Math.min(targetWidth, originalWidth);
        const height = Math.round(width / aspect);

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');

        if (!ctx) {
          reject(new Error('Could not get 2D context from canvas'));
          return;
        }

        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, width, height);

        canvas.toBlob(
          (blob) => {
            if (blob) {
              resolve(blob);
            } else {
              reject(new Error('Canvas to Blob conversion failed'));
            }
          },
          'image/webp',
          quality
        );
      };
      img.onerror = reject;
      img.src = e.target?.result as string;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
