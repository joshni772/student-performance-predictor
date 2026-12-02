import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Student Pulse | Performance Predictor",
  description:
    "A clear, supportive student performance dashboard based on study time and attendance.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
