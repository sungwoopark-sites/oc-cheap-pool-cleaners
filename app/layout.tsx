import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OC Cheap Pool Cleaners | Affordable Pool Service in Orange County",
  description:
    "Affordable, reliable pool cleaning service in Orange County, CA. Weekly maintenance, chemical balancing, repairs & more. Get a free quote today! Call Ryan Pound.",
  keywords:
    "cheap pool cleaning Orange County, affordable pool service OC, pool maintenance Orange County, pool cleaner near me, budget pool service",
  openGraph: {
    title: "OC Cheap Pool Cleaners | Orange County Pool Service",
    description:
      "Professional pool cleaning at prices you can afford. Serving all of Orange County. Get a free quote today!",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Montserrat:wght@700;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
