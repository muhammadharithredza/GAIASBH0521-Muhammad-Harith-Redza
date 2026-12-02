// Exercise 1: Image Gallery with Keyboard Navigation - arrow keys move, Space toggles fullscreen, Escape closes fullscreen, click selects an image
import { useState } from 'react'
import './exercise01_4.4.css'

// Put the pictures in public/images/gallery
const images = [
  { id: 1, src: '/images/gallery/gallery-1.jpg', title: 'Picture 1' },
  { id: 2, src: '/images/gallery/gallery-2.jpg', title: 'Picture 2' },
  { id: 3, src: '/images/gallery/gallery-3.jpg', title: 'Picture 3' },
  { id: 4, src: '/images/gallery/gallery-4.jpg', title: 'Picture 4' },
]

function ImageGallery() {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [isFullscreen, setIsFullscreen] = useState(false)

  // The gallery listens with onKeyDown, so it needs focus first (click it or press Tab)
  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      setSelectedIndex((prev) => (prev + 1) % images.length)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      setSelectedIndex((prev) => (prev - 1 + images.length) % images.length)
    } else if (e.key === ' ') {
      e.preventDefault() // stop the page from scrolling
      setIsFullscreen((prev) => !prev)
    } else if (e.key === 'Escape') {
      setIsFullscreen(false)
    }
  }

  const selectedImage = images[selectedIndex]

  return (
    <div className="gallery" tabIndex={0} onKeyDown={handleKeyDown}>
      <h2>Image Gallery</h2>
      <p className="gallery-help">
        Click the gallery first, then use ← → to move, Space for fullscreen, Escape to close.
      </p>

      <div className="gallery-main">
        <img src={selectedImage.src} alt={selectedImage.title} />
        <p>
          {selectedImage.title} ({selectedIndex + 1} of {images.length})
        </p>
      </div>

      <div className="gallery-thumbnails">
        {images.map((image, index) => (
          <img
            key={image.id}
            src={image.src}
            alt={image.title}
            className={index === selectedIndex ? 'thumbnail selected' : 'thumbnail'}
            onClick={() => setSelectedIndex(index)}
            onDoubleClick={() => setIsFullscreen(true)}
          />
        ))}
      </div>

      {isFullscreen && (
        <div className="gallery-fullscreen" onClick={() => setIsFullscreen(false)}>
          <img src={selectedImage.src} alt={selectedImage.title} />
          <p>{selectedImage.title} (press Escape or click to close)</p>
        </div>
      )}
    </div>
  )
}

export default ImageGallery
