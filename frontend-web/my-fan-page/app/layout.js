
import "./globals.css";
// ``import Nav from "./components/Nav";``

export const metadata = {
  title: "My Fan Page",
  description: "A page about the things I love.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {/* <Nav /> */}
        {children}
        <footer style={{ marginTop: "2rem", textAlign: "center", color: "#530707" }}>
          Built with Next.js 💙
        </footer>
      </body>
    </html>
  );
}