import ThemeRegistry from "@/theme/ThemeRegistry";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { CartProvider } from "@/context/CartContext";
import { UserProvider } from "@/context/UserContext";

export const metadata = {
  title: "LUSSO",
  description: "Thời trang quiet luxury hiện đại",
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body>
        <ThemeRegistry>
          <UserProvider>
            <CartProvider>
              <Navbar />
              <main>{children}</main>
              <Footer />
            </CartProvider>
          </UserProvider>
        </ThemeRegistry>
      </body>
    </html>
  );
}
