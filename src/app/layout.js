import { Urbanist } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const urbanist = Urbanist({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-urbanist",
});

export const metadata = {
  title: "PhytoAI - Your Botanical Companion",
  description:
    "PhytoAI is your go-to botanical companion, providing accurate plant identification and detailed botanical analysis. Whether you're a gardener, student, or plant enthusiast, PhytoAI helps you explore the world of plants with ease. Simply input a plant name or family, and let PhytoAI deliver comprehensive insights in a user-friendly format.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={urbanist.variable}>
      <body className="antialiased font-sans" suppressHydrationWarning={true}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
