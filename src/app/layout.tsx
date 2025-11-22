import type { Metadata } from "next";
import NavBar from "../components/NavBar";
import "./globals.css";

export const metadata: Metadata = {
  title: "IST & HPT",
  description:
    "A personal exploration of Instructional Systems Technology and Human Performance Technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-gray-50 antialiased">
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap"
          rel="stylesheet"
        />
        <NavBar />
        {children}
      </body>
    </html>
  );
}
