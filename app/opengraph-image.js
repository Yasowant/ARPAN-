// Share image shown when the site is posted on WhatsApp, Facebook, LinkedIn, X etc.
import { ImageResponse } from "next/og";
import { sitePhotos } from "@/lib/products";

export const alt = "ARPANÉ Women's Collection — Kurtis, Tops & Slacks, New Delhi";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#fbf3ef" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 70px" }}>
          <div style={{ fontSize: 26, letterSpacing: 6, color: "#b08a3e" }}>WOMEN&apos;S COLLECTION · NEW DELHI</div>
          <div style={{ fontSize: 110, color: "#5b1a33", marginTop: 16, letterSpacing: 4 }}>ARPANÉ</div>
          <div style={{ fontSize: 40, color: "#5b1a33", marginTop: 8 }}>Kurtis · Tops · Slacks</div>
          <div style={{ fontSize: 26, color: "#7d6870", marginTop: 28 }}>Tughlakabad Extension · WhatsApp +91 88263 64963</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={sitePhotos.heroMain} width={420} height={630} style={{ objectFit: "cover" }} alt="" />
      </div>
    ),
    size
  );
}
