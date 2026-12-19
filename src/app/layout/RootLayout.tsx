import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import "../styles/globals.css";
import { QueryProvider } from "./QueryProvider";

const montserrat = Montserrat({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: "Goal Ways — умный помощник в достижении целей",
  description:
    "Goal Ways — MVP уже доступен. Ставь цели с помощью ИИ или вручную, создавай задачи и двигайся к результату без прокрастинации.",
  icons: { icon: "/assets/logo.svg" },
};

export const viewport: Viewport = { themeColor: "#09080d" };

export function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={montserrat.variable} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: 'document.documentElement.classList.add("js")' }}
        />
      </head>
      <body>
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
