import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../app/assets/index.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Layout from "./components/Layout";
import { Toaster } from "react-hot-toast";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Shofy-multipurpose Ecomarce Website",
  description: "test application for Education purpose ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
      <Layout>
            <Header />
         {children}
        <Footer />
        <Toaster position ="bottom-right" toastOptions={{duration:3000,
          style:{background:"#000000",color:"#ffffff"}
        }}/>
      </Layout>
      </body>
    </html>
  );
}
