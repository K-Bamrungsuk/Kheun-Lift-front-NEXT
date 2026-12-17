"use client";

import { useId, useState } from "react";
import Cropper, { type Area } from "react-easy-crop";

export function AvatarCropper({
  src,
  onCropComplete,
  onError,
}: {
  src: string;
  onCropComplete: (area: Area) => void;
  onError: () => void;
}) {
  const zoomId = useId();
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);

  return (
    <div>
      <div className="relative mx-auto aspect-square w-full max-w-72 overflow-hidden rounded bg-background">
        <Cropper
          image={src}
          crop={crop}
          zoom={zoom}
          aspect={1}
          cropShape="round"
          showGrid={false}
          onCropChange={setCrop}
          onZoomChange={setZoom}
          onCropComplete={(_, pixels) => onCropComplete(pixels)}
          mediaProps={{ onError }}
          cropperProps={{
            role: "group",
            "aria-label": "Crop area, drag or use arrow keys",
          }}
          classes={{
            cropAreaClassName:
              "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent",
          }}
        />
      </div>
      <label htmlFor={zoomId} className="mt-4 block text-xs text-muted">
        Zoom
      </label>
      <input
        id={zoomId}
        type="range"
        min={1}
        max={3}
        step={0.01}
        value={zoom}
        onChange={(event) => setZoom(Number(event.target.value))}
        className="mt-1 w-full accent-accent"
      />
    </div>
  );
}
