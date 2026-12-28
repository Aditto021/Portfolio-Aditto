import "@fontsource-variable/manrope/wght.css";
import "@fontsource/space-mono/400.css";
import "./style.css";
import "./spatial.css";
import type { Metadata, Viewport } from "next";
import { profile } from "@/content";
import { siteUrl } from "@/site";
import { SiteHeader } from "@/components/site-header";
import { SiteMotion } from "@/components/motion";
import { Footer } from "@/components/footer";

export const viewport: Viewport = { colorScheme: "dark", themeColor: "#080b10", width: "device-width", initialScale: 1 };

export const metadata: Metadata = {
  metadataBase: siteUrl(),
  title: { default: profile.name + " · Software Developer", template: "%s · " + profile.name },
  description: "Portfolio of Tanvir Ahmed Aditto, a software developer in Dhaka building web products, mobile apps and 3D experiences.",
  applicationName: "Aditto Portfolio",
  icons: { icon: "/brand/aditto-icon.png" },
  openGraph: {
    type: "website",
    title: profile.name + " · Software Developer",
    description: "Selected web, mobile, robotics and creative development projects.",
    siteName: profile.name,
    images: [{ url: "/media/titanium.webp", width: 1500, height: 1000, alt: "A dark titanium sculpture with cyan edge lighting" }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body id="top">
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader />
        {children}
        <Footer />
        <SiteMotion />
      </body>
    </html>
  );
}
