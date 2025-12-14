
// ---------- app/about/page.tsx ----------
export default function About() {
  return (
    <section className="space-y-10">
      <h1 className="text-3xl font-bold">À propos</h1>

      <p className="text-gray-700 max-w-3xl">
        Ingénieur systèmes avec 20 ans d’expérience, spécialisé Linux
        et Kubernetes. Intervention sur des infrastructures critiques
        avec une approche orientée fiabilité et continuité de service.
      </p>

      <div>
        <h2 className="font-semibold">Contact</h2>
        <p>
          📧{' '}
          <a href="mailto:contact@mn-solution.dev" className="underline">
            contact@mn-solution.dev
          </a>
        </p>
        <p>
          🔗{' '}
          <a
            href="https://www.linkedin.com/in/TON-PROFIL"
            className="underline"
          >
            LinkedIn
          </a>
        </p>
      </div>
    </section>
  )
}
