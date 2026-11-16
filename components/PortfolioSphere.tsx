'use client';

import { useEffect, useRef, useState } from 'react';
import { FEATURED_CARD_COUNT } from '../portfolio-config.mjs';
import CardSphere, { type SpherePhoto, type SpherePhotos } from './CardSphere';

export default function PortfolioSphere({ initialPhotos }: { initialPhotos: SpherePhotos }) {
  const [photos, setPhotos] = useState(initialPhotos);
  const [openPhoto, setOpenPhoto] = useState<SpherePhoto | null>(null);
  const viewer = useRef<HTMLDialogElement>(null);
  const reserveSlots = Object.keys(photos).map(Number).filter((slot) => slot >= FEATURED_CARD_COUNT);

  useEffect(() => {
    const dialog = viewer.current;
    if (openPhoto && dialog && !dialog.open) dialog.showModal();
  }, [openPhoto]);

  function shuffle() {
    for (let index = reserveSlots.length - 1; index > 0; index--) {
      const other = Math.floor(Math.random() * (index + 1));
      [reserveSlots[index], reserveSlots[other]] = [reserveSlots[other], reserveSlots[index]];
    }

    const replacements = reserveSlots.slice(0, FEATURED_CARD_COUNT);
    setPhotos((current) => {
      const next = { ...current };
      replacements.forEach((slot, featured) => {
        next[featured] = current[slot];
        next[slot] = current[featured];
      });
      return next;
    });
  }

  return (
    <>
      <div className="sphere-slot">
        <CardSphere loadFont={false} photos={photos} onPhotoOpen={setOpenPhoto} cardScale={0.94} allowCardOverflow />
      </div>
      {reserveSlots.length > 0 && (
        <button className="shuffle-button" type="button" onClick={shuffle}>shuffle</button>
      )}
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
