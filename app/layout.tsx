import type { Metadata } from "next";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/manrope";
import "@/styles/globals.css";
import "@/styles/engineering.css";

export const metadata: Metadata = {
  title: "Rahul Patel | Software Engineer",
  description: "Rahul Patel — Software Engineer with five years of production experience across legal technology, telehealth, HR systems and education.",
  icons: { icon: "/profile-photo.jpg" },
  openGraph: { title: "Rahul Patel | Software Engineer", description: ".NET backend engineering, production AI integrations and measurable performance." }
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
