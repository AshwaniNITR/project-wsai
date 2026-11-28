import "./globals.css";
import type { Metadata } from "next";
import { Outfit, Manrope, Fira_Code } from "next/font/google";
import Contact from "../components/contact";
import Navbar from "../components/Navbar";
import SeminarLoader from "../components/SeminarLoader";
import CustomCursor from "../components/CustomCursor";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-fira-code",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ece-quantum-ai-seminar.nitrkl.ac.in"),
  title:
    "AI/ML & Quantum Tech for Antenna/RF Design | 5-Day Seminar | ECE, NIT Rourkela",
  description:
    "A 5-Day Hybrid Seminar on Recent Advancements in AI/ML and Quantum Technology for Antenna/RF Design (22nd – 26th January, 2027), organized by the Department of Electronics and Communication Engineering, NIT Rourkela.",
  icons: {
    icon: [
      { url: "/seminar-icon.svg", type: "image/svg+xml" },
      { url: "/seminar-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/seminar-icon.svg",
    apple: "/seminar-icon.png",
  },
  keywords: [
    "AI/ML Antenna Design",
    "Quantum Technology RF Design",
    "Quantum Antenna Toolbox",
    "ECE Seminar NIT Rourkela",
    "Qiskit Antenna Seminar",
    "Quantum Rydberg Receiver",
    "Physics Informed Machine Learning Electromagnetics",
    "Edge ML Raspberry Pi ESP32",
    "NIT Rourkela ECE 2027",
  ],
  authors: [{ name: "Department of ECE, NIT Rourkela" }],
  creator: "Department of ECE, NIT Rourkela",
  publisher: "National Institute of Technology Rourkela",
  openGraph: {
    title:
      "5-Day Seminar: AI/ML & Quantum Technology for Antenna/RF Design | NIT Rourkela",
    description:
      "22nd – 26th January, 2027 (Hybrid Mode) • Organized by Department of Electronics and Communication Engineering, NIT Rourkela.",
    siteName: "ECE Quantum & AI/ML Antenna Seminar 2027",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/seminar-anechoic-chamber.jpg",
        width: 1200,
        height: 630,
        alt: "AI/ML and Quantum Technology for Antenna/RF Design Seminar - NIT Rourkela",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "5-Day Seminar: AI/ML & Quantum Technology for Antenna/RF Design | NIT Rourkela",
    description:
      "22nd – 26th January, 2027 (Hybrid Mode) • Department of ECE, NIT Rourkela.",
    images: ["/seminar-anechoic-chamber.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${manrope.variable} ${firaCode.variable}`}
      suppressHydrationWarning
    >
      <body
        className={`${manrope.className} bg-[#FAF7F2] text-stone-900 antialiased`}
        suppressHydrationWarning
      >
        <SeminarLoader />
        <CustomCursor />
        <Navbar />
        <main>{children}</main>
        <Contact />
      </body>
    </html>
  );
}
