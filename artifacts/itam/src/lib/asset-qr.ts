// The text stored in an asset's QR label. Scanning it with any phone camera
// shows the asset number, name and type, one per line.

export interface AssetQrFields {
  assetTag: string;
  assetName: string;
  category: string;
}

// Names can contain line breaks or runs of spaces; keep each field on one line.
function oneLine(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

export function assetQrPayload({ assetTag, assetName, category }: AssetQrFields): string {
  const type = oneLine(category);
  const typeLabel = type.charAt(0).toUpperCase() + type.slice(1);
  return [
    `Asset No: ${oneLine(assetTag)}`,
    `Name: ${oneLine(assetName)}`,
    `Type: ${typeLabel}`,
  ].join("\n");
}
