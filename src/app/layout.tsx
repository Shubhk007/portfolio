import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shubham Khare - Software Engineer Portfolio",
  description: "Portfolio of Shubham Khare - Senior Software Engineer specializing in distributed systems, microservices, and cloud-native applications.",
  keywords: ["Software Engineer", "Java", "Python", "Kubernetes", "Microservices", "System Design"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="h-full overflow-hidden">{children}</body>
    </html>
  );
}
