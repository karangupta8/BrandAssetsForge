/**
 * Generates a .ico file from PNG image data buffers.
 * ICO format: header + directory entries + image data
 */
export async function generateIco(pngBlobs: { size: number; blob: Blob }[]): Promise<Blob> {
  const images: { size: number; data: Uint8Array }[] = [];

  for (const { size, blob } of pngBlobs) {
    const buffer = await blob.arrayBuffer();
    images.push({ size, data: new Uint8Array(buffer) });
  }

  // ICO header: 6 bytes
  const headerSize = 6;
  const dirEntrySize = 16;
  const dirSize = dirEntrySize * images.length;
  let dataOffset = headerSize + dirSize;

  const totalSize = dataOffset + images.reduce((sum, img) => sum + img.data.length, 0);
  const buffer = new ArrayBuffer(totalSize);
  const view = new DataView(buffer);

  // Header
  view.setUint16(0, 0, true); // reserved
  view.setUint16(2, 1, true); // type: 1 = ICO
  view.setUint16(4, images.length, true); // count

  // Directory entries + data
  for (let i = 0; i < images.length; i++) {
    const img = images[i];
    const offset = headerSize + i * dirEntrySize;

    view.setUint8(offset, img.size < 256 ? img.size : 0); // width
    view.setUint8(offset + 1, img.size < 256 ? img.size : 0); // height
    view.setUint8(offset + 2, 0); // color palette
    view.setUint8(offset + 3, 0); // reserved
    view.setUint16(offset + 4, 1, true); // color planes
    view.setUint16(offset + 6, 32, true); // bits per pixel
    view.setUint32(offset + 8, img.data.length, true); // size
    view.setUint32(offset + 12, dataOffset, true); // offset

    const target = new Uint8Array(buffer, dataOffset, img.data.length);
    target.set(img.data);
    dataOffset += img.data.length;
  }

  return new Blob([buffer], { type: "image/x-icon" });
}
