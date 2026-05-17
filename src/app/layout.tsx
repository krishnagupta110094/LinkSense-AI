import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import SessionWrapper from "@/components/Wrapper/SessionWrapper";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: "LinkSense | Your AI Digital Brain",
  description: "Save and search social media links with ease.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.className} bg-[#0a0a0a] text-white antialiased`}
      >
        <SessionWrapper>
          <Toaster
            position="top-center"
            toastOptions={{
              style: {
                background: "#0c0c0c",
                color: "#fff",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "12px",
                fontSize: "14px",
              },
              success: {
                iconTheme: {
                  primary: "#2dd4bf",
                  secondary: "#0c0c0c",
                },
              },
            }}
          />
          {children}
        </SessionWrapper>
      </body>
    </html>
  );
}
