'use client';

import { useEffect, useRef, useState } from 'react';

export type Photo = { src: string; fullSrc?: string; alt: string; width?: number; height?: number };

export default function PhotoGrid({ initialPhotos }: { initialPhotos: Photo[] }) {
  const [photos, setPhotos] = useState(initialPhotos);
  const [openPhoto, setOpenPhoto] = useState<Photo | null>(null);
  const viewer = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const shuffled = [...initialPhotos];
    for (let index = shuffled.length - 1; index > 0; index--) {
      const other = Math.floor(Math.random() * (index + 1));
      [shuffled[index], shuffled[other]] = [shuffled[other], shuffled[index]];
    }
    setPhotos(shuffled);
  }, [initialPhotos]);

  useEffect(() => {
    const dialog = viewer.current;
    if (openPhoto && dialog && !dialog.open) dialog.showModal();
  }, [openPhoto]);

  return (
    <>
      <section className="photo-grid" aria-label="Photography portfolio">
        {photos.map((photo, index) => (
          <button
            key={photo.src}
            className="photo-tile"
            type="button"
            aria-label={`Enlarge: ${photo.alt}`}
            onClick={() => setOpenPhoto(photo)}
          >
            <img
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              loading={index < 6 ? 'eager' : 'lazy'}
              decoding="async"
            />
          </button>
        ))}
      </section>
      <dialog
        ref={viewer}
        className="photo-viewer"
        aria-label="Enlarged photo"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onClose={() => setOpenPhoto(null)}
      >
        {openPhoto && <img src={openPhoto.fullSrc ?? openPhoto.src} alt={openPhoto.alt} draggable={false} />}
        <button type="button" className="photo-viewer-close" onClick={() => viewer.current?.close()}>close</button>
      </dialog>
    </>
  );
}
