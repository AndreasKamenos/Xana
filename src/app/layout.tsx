import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/dm-sans";
import "@fontsource/italiana";
import "@fontsource-variable/jost";
import "./globals.css";

export const metadata: Metadata = {
  title: "Xana: turn first visits into regulars",
  description:
    "One QR code on every table. Guests get your menu, Wi-Fi and a stamp card. You get their details, private feedback, and automatic emails that bring them back.",
  openGraph: {
    title: "Xana: turn first visits into regulars",
    description:
      "One code on every table: menu, Wi-Fi, stamp card, private feedback, and automatic emails that bring guests back.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#15120f",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="antialiased">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
