import "./globals.css";

export const metadata = {
  title: "HomeBuyer Help",
  description: "Zero-down homeownership, simply and securely."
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
