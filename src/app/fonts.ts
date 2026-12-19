import localFont from "next/font/local";

export const nunitoSans = localFont({
  src: "./fonts/nunito-sans-latin.woff2",
  weight: "700 800",
  display: "swap",
  variable: "--font-nunito-sans",
});

export const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "400 500",
  display: "swap",
  variable: "--font-inter",
});

export const jetBrainsMono = localFont({
  src: "./fonts/jetbrains-mono-latin.woff2",
  weight: "400 500",
  display: "swap",
  variable: "--font-jetbrains-mono",
});
