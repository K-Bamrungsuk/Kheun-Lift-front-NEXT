import type { Area } from "react-easy-crop";

const SIZE = 512;

export async function cropImage(src: string, area: Area): Promise<File | null> {
  const image = new Image();
  image.src = src;
  await image.decode();

  const canvas = document.createElement("canvas");
  canvas.width = SIZE;
  canvas.height = SIZE;
  const context = canvas.getContext("2d");
  if (!context) return null;

  // JPEG has no alpha, so transparent PNG areas would turn black.
  context.fillStyle = "#fff";
  context.fillRect(0, 0, SIZE, SIZE);
  context.drawImage(
    image,
    area.x,
    area.y,
    area.width,
    area.height,
    0,
    0,
    SIZE,
    SIZE,
  );

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/jpeg", 0.9),
  );
  if (!blob) return null;
  return new File([blob], "avatar.jpg", { type: "image/jpeg" });
}
