import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QueryProvider from "@/components/providers/QueryProvider";
import "./globals.css";

export const metadata = {
  title: "MUA Orthopaedic Store | Premium Medical Equipment",
  description: "High-quality orthopaedic materials, supports, and mobility aids.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen flex flex-col">
        <QueryProvider>
          <Navbar />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </QueryProvider>
      </body>
    </html>
  );
}
