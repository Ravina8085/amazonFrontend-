"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Providers from "./provider";

import Footer from "../app/components/layout/Footer";

import "./globals.css";
import AmazonNavbar from "./components/AmazonNavbar/page";

const queryClient = new QueryClient();

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <QueryClientProvider client={queryClient}>
          <AmazonNavbar/>
          <Providers>{children }</Providers>
          <Footer />
        </QueryClientProvider>
      </body>
    </html>
  );
}
