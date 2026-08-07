import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import AppShell from "@/components/layout/AppShell";
import ToastProvider from "@/components/layout/ToastProvider";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Athukorala Group (PVT) LTD. | Plantation Intelligence",
  description:
    "Plantation monitoring, disease detection, yield prediction and decision support system for Athukorala Tea Factory, Pitigala Sri Lanka.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} h-full antialiased`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('app-theme');if(t==='light'||t==='dark'){document.documentElement.setAttribute('data-theme',t);}}catch(e){}})();",
          }}
        />
      </head>
      <body className="min-h-full bg-background text-foreground">
        <ToastProvider />
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
