import { useEffect, useRef } from 'react'

/** Older pictures are dropped, so that a loop with plt.show() cannot fill the memory. */
export const MAX_PLOTS = 10

/** Drawn on a canvas, because the security policy of the app does not allow images from memory. */
function Plot({ png, label }: { png: Uint8Array<ArrayBuffer>; label: string }) {
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    let current = true
    void createImageBitmap(new Blob([png], { type: 'image/png' })).then((bitmap) => {
      const element = canvas.current
      if (current && element) {
        element.width = bitmap.width
        element.height = bitmap.height
        element.getContext('2d')!.drawImage(bitmap, 0, 0)
      }
      bitmap.close()
    })
    return () => {
      current = false
    }
  }, [png])

  return <canvas ref={canvas} className="plot" role="img" aria-label={label} />
}

export function Plots({ images, label }: { images: readonly Uint8Array<ArrayBuffer>[]; label(number: number): string }) {
  if (images.length === 0) return null
  return (
    <div className="plots">
      {images.map((png, i) => (
        <Plot key={i} png={png} label={label(i + 1)} />
      ))}
    </div>
  )
}
