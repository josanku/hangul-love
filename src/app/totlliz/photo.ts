/** Phones and tablets: a downloaded picture lands in Files or Drive there, not in the photo album. */
export const isTouch = () => matchMedia("(pointer: coarse)").matches;
export const isApple = () => /iP(hone|ad|od)/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);

export function download(file: File) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(file);
  a.download = file.name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 60_000);
}

/** Saves a picture: PhotoDialog helps it into the photo album on a phone, a plain download elsewhere. */
export function savePicture(file: File) {
  if (isTouch()) window.postMessage({ totlliz: "photo", file, name: file.name }, location.origin);
  else download(file);
}

/** onClick of a link to a picture file. Without a phone the link downloads by itself. */
export async function savePictureLink(e: React.MouseEvent<HTMLAnchorElement>) {
  if (!isTouch()) return;
  e.preventDefault();
  const { href, download: name } = e.currentTarget;
  const r = await fetch(href).catch(() => null);
  if (!r?.ok) return void (location.href = href);
  savePicture(new File([await r.blob()], name, { type: "image/jpeg" }));
}
