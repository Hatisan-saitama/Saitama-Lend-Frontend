import './globals.css'

export const metadata = {
  title: 'Saitama-Lend Dashboard',
  description: 'DeFi Lending Dashboard for Saitama-Lend Protocol',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
