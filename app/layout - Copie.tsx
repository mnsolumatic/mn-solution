// ---------- app/layout.tsx ----------
import './globals.css'

export const metadata = {
  title: 'MN Solution – Expertise Systèmes & Kubernetes',
  description:
    'Expert Systèmes Linux & Kubernetes – Freelance | 20 ans d’expérience – Full remote',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className="bg-gray-50 text-gray-900">
        <header className="border-b bg-white">
          <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
            <span className="font-semibold">MN Solution</span>
            <nav className="space-x-6 text-sm">
              <a href="/">Accueil</a>
              <a href="/services">Services</a>
              <a href="/about">À propos</a>
            </nav>
          </div>
        </header>

        <main className="max-w-5xl mx-auto px-6 py-16">
          {children}
        </main>

        <footer className="border-t bg-white">
          <div className="max-w-5xl mx-auto px-6 py-6 text-sm text-gray-500 flex justify-between">
            <span>© {new Date().getFullYear()} MN Solution</span>
            <span>Full remote – France / Europe</span>
          </div>
        </footer>
      </body>
    </html>
  )
}
