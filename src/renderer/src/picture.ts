const SIZE = 256

/** Cuts the middle square out of a picture file and makes it small, so it fits into the saved progress. */
export async function readPicture(file: File): Promise<string> {
  const image = await createImageBitmap(file)
  const side = Math.min(image.width, image.height)
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = SIZE
  const context = canvas.getContext('2d')!
  context.drawImage(image, (image.width - side) / 2, (image.height - side) / 2, side, side, 0, 0, SIZE, SIZE)
  image.close()
  // WebP is small and keeps transparency.
  return canvas.toDataURL('image/webp', 0.85)
}
