export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      <h1>Layout Authen</h1>
      {children}
    </div>
  );
}
