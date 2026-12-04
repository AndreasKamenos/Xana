"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";

export default function DemoQr({ size = 148 }: { size?: number }) {
  const [svg, setSvg] = useState<string | null>(null);

  useEffect(() => {
    const url = `${window.location.origin}/demo`;
    QRCode.toString(url, { type: "svg", margin: 0, color: { dark: "#14201b", light: "#ffffff" } })
      .then(setSvg)
      .catch(() => setSvg(null));
  }, []);

  return (
    <div
      role="img"
      aria-label="QR code that opens the Xana demo page"
      style={{ width: size, height: size }}
      className="[&>svg]:h-full [&>svg]:w-full"
      dangerouslySetInnerHTML={svg ? { __html: svg } : undefined}
    />
  );
}
