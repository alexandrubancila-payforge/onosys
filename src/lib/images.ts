import type { ImageMetadata } from 'astro'
import { getImage } from 'astro:assets'

/** Quality per format, 1 to 100. */
export interface PhotoQuality {
  avif: number
  webp: number
}

/**
 * Photos are served as AVIF, with WebP for browsers that can't read AVIF. These qualities were measured
 * on every photo in the site: they keep each file at SSIM 0.99 or more against the original, so the loss
 * can't be seen. WebP needs a higher number than AVIF for the same result.
 */
export const PHOTO_QUALITY: PhotoQuality = { avif: 80, webp: 95 }

/** For portraits and photos made 480 px wide or less, where AVIF at 80 starts to show. */
export const FINE_QUALITY: PhotoQuality = { avif: 88, webp: 95 }

/** Logos are flat colour, where WebP at 80 already measures SSIM 0.994 or more. */
export const LOGO_QUALITY = 80

interface BackgroundOptions {
  /** Width of the file in px. Defaults to the source width; never larger than the source. */
  width?: number
  quality?: PhotoQuality
}

/**
 * A photo used as a CSS background (cropped or zoomed art). Returns declarations for a `style`
 * attribute; the stylesheet keeps the position, size and repeat. A photo that carries content belongs
 * in an <img>: use the Photo component.
 */
export async function photoBackground(src: ImageMetadata, { width, quality = PHOTO_QUALITY }: BackgroundOptions = {}): Promise<string> {
  const size = fileWidth(src, width)
  const [avif, webp] = await Promise.all([
    getImage({ src, width: size, format: 'avif', quality: quality.avif }),
    getImage({ src, width: size, format: 'webp', quality: quality.webp }),
  ])
  return backgroundDeclarations(avif.src, webp.src)
}

/** The width to make: the one asked for, capped at the source so nothing is ever enlarged. */
export function fileWidth(src: Pick<ImageMetadata, 'width'>, width?: number): number {
  return Math.min(Math.round(width ?? src.width), src.width)
}

/** The widths for a srcset: each capped at the source, without repeats, smallest first. */
export function srcsetWidths(src: Pick<ImageMetadata, 'width'>, widths: number[]): number[] {
  return [...new Set(widths.map((width) => fileWidth(src, width)))].sort((a, b) => a - b)
}

/**
 * The width a photo is drawn at when it covers a box (object-fit: cover). A photo wider than the box's shape
 * shows wider than the box, cropped at the sides: make its file for that width, or the browser stretches a
 * smaller one and the photo blurs.
 */
export function coverWidth(src: Pick<ImageMetadata, 'width' | 'height'>, box: { width: number; height: number }): number {
  return Math.ceil(Math.max(box.width, (box.height * src.width) / src.height))
}

/** Browsers without image-set() drop the second declaration and keep the plain WebP one. */
export function backgroundDeclarations(avif: string, webp: string): string {
  return `background-image: url("${webp}"); background-image: image-set(url("${avif}") type("image/avif"), url("${webp}") type("image/webp"))`
}

/**
 * The box a logo gets in a row of logos, so wide wordmarks and square marks look about the same size: each covers
 * roughly `area` square px, but never more than `maxWidth` by `maxHeight`. Keeps the logo's proportions.
 */
export function logoBox(src: Pick<ImageMetadata, 'width' | 'height'>, { area, maxWidth, maxHeight }: { area: number; maxWidth: number; maxHeight: number }) {
  const ratio = src.width / src.height
  const height = Math.min(Math.sqrt(area / ratio), maxHeight, maxWidth / ratio)
  return { width: Math.round(height * ratio), height: Math.round(height) }
}
