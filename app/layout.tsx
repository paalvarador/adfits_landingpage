import type { Metadata } from "next";
import { Black_Ops_One, Poppins } from "next/font/google";
import "./globals.css";

const blackOps = Black_Ops_One({ 
  weight: "400",
  subsets: ["latin"],
  variable: "--font-black-ops"
});

const poppins = Poppins({ 
  weight: ["400", "700", "900"],
  subsets: ["latin"],
  variable: "--font-poppins"
});

export const metadata: Metadata = {
  title: "AD FITS — La app para gestionar tu Box",
  description:
    "Gestión de WODs, horarios recurrentes, pagos, deudas y atletas para Boxes de CrossFit y entrenamiento funcional. Disponible para Android e iOS.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${blackOps.variable} ${poppins.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
