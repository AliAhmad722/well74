// app/layout.tsx
import "./globals.css";

export const metadata = {
  title: "Ali Ahmad — Hacker Theme",
  description: "Hacker-style coding terminal page",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
