import QRCode from "qrcode";
export interface QROptions {
  size: number; fg: string; bg: string; margin: number;
  level: "L" | "M" | "Q" | "H";
}
export const defaultQROptions: QROptions = {
  size: 320, fg: "#171719", bg: "#FFFFFF", margin: 4, level: "M",
};
export async function generateQRDataURL(text: string, opt: QROptions): Promise<string> {
  return QRCode.toDataURL(text, {
    width: opt.size, margin: opt.margin, errorCorrectionLevel: opt.level,
    color: { dark: opt.fg, light: opt.bg },
  });
}
export async function downloadQRPNG(text: string, opt: QROptions, filename = "qr.png") {
  const url = await generateQRDataURL(text, opt);
  const a = document.createElement("a");
  a.href = url; a.download = filename; a.click();
}
export async function downloadQRSVG(text: string, opt: QROptions, filename = "qr.svg") {
  const svg = await QRCode.toString(text, {
    type: "svg", margin: opt.margin, errorCorrectionLevel: opt.level,
    color: { dark: opt.fg, light: opt.bg },
  });
  const blob = new Blob([svg], { type: "image/svg+xml" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename; a.click();
  URL.revokeObjectURL(url);
}
