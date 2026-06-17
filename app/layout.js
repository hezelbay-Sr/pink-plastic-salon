export const metadata = {
  title: "Pink Plastic Salon & Spa · Dubai",
  description: "Hair, nails, skin & tanning — a full beauty destination in the heart of Dubai.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
