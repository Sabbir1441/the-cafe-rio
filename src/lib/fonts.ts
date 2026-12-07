import { Anek_Bangla, Archivo } from "next/font/google";

// Anek Bangla: contemporary Bangla type family by Ek Type with a width axis,
// used condensed for headlines and normal width for text.
export const anek = Anek_Bangla({
  subsets: ["bengali", "latin"],
  axes: ["wdth"],
  display: "swap",
  variable: "--font-anek",
});

// Archivo: grotesk with a width axis; condensed caps for English display and labels.
export const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
  variable: "--font-archivo",
});
