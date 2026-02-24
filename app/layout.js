import './globals.css'

export const metadata = {
  title: 'Dani & Carmen - Nuestra Historia de Amor',
  description: 'Una web especial para San Valentín',
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
