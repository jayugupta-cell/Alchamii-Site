import type { Metadata } from "next";
import { DM_Sans, Manrope } from "next/font/google";
import SmoothScroll from "./Components/animations/SmoothScroll";
import Navbar from "./Components/Navbar";
import "./globals.css";
import Footer from "./Components/Footer";

export const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});


export const metadata: Metadata = {
  title: "The Alchamii | Auditing of Accounts LLC",
  description: "Professional auditing and accounting services in UAE.",

  icons: {
    icon: [
      {
        url: "/logo/favicon.png?v=2",
        type: "image/png",
      },
    ],
    shortcut: "/logo/favicon.png?v=2",
    apple: "/logo/favicon.png?v=2",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SmoothScroll>
          <Navbar/>
        {children}
        <Footer/>
        </SmoothScroll>
      </body>
    </html>
  );
}
