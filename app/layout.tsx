import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lingua — ELT-111 Classroom",
  description: "A friendly learning space for ELT-111 students: weekly classes, assignments, and simple English practice ideas.",
  applicationName: "Lingua ELT-111",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
