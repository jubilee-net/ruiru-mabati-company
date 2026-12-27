'use client';

import { useState } from 'react';

export default function ProductGallery({ images = [], name }) {
  const [active, setActive] = useState(0);
  const list = images.length ? images : [];
  if (!list.length) return null;

  return (
    <div>
      <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-lg bg-ink-900">
        <img src={list[active]} alt={`${name} photo ${active + 1}`} className="h-full w-full object-contain" />
      </div>
      {list.length > 1 ? (
        <div className="mt-3 grid grid-cols-5 gap-2 sm:grid-cols-6">
          {list.map((img, i) => (
            <button
              key={img}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show photo ${i + 1} of ${name}`}
              aria-current={i === active}
              className={`aspect-square overflow-hidden rounded-md bg-ink-900 ring-2 transition ${
                i === active ? 'ring-rust-500' : 'ring-transparent hover:ring-steel-300'
              }`}
            >
              <img src={img} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
