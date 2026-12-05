import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ELT-111 Classroom",
  description: "Your ELT-111 course dashboard, schedule, and assignments.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
