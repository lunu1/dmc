import "./globals.css";
import Header from "./components/layout/Header";
import CustomCursor from "./components/ui/CustomCursor";
import Footer from "./components/layout/Footer";

export const metadata = {
  title: "DNM | Decor N More",
  description: "Your site description here",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900">
        <CustomCursor />
        <Header />
        <main >{children}</main>
        <Footer />
      </body>
    </html>
  );
}