import type { Metadata } from "next";
import "./globals.css";
import "./lab.css";

export const metadata: Metadata = {
  title: "GridLab 3D | Electrical learning lab",
  description: "An interactive electrical engineering learning laboratory.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
