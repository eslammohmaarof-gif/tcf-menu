import "./globals.css";
import { restaurant } from "../data/menu";

export const metadata = {
  title: `${restaurant.name} | المنيو`,
  description: `منيو ${restaurant.name} الإلكتروني`,
  icons: {
    icon: "/logo.jpg",
    apple: "/logo.jpg",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="antialiased">{children}</body>
    </html>
  );
}
