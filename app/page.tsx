export default function Home() {
  return (
    <section className="space-y-16">
      <div className="space-y-6">
        <h1 className="text-4xl font-bold">
          Expert Systèmes Linux & Kubernetes – Freelance
        </h1>

        <p className="text-lg text-gray-700">
          20 ans d’expérience – Interventions full remote
        </p>

        <p className="text-gray-700 max-w-3xl">
          J’accompagne les entreprises dans la conception, l’exploitation
          et la sécurisation d’infrastructures Linux et Kubernetes critiques,
          avec une approche pragmatique orientée fiabilité, performance
          et continuité de service.
        </p>

        <a
          href="mailto:contact@mn-solution.dev"
          className="inline-block rounded-xl bg-black text-white px-6 py-3"
        >
          Me contacter
        </a>
      </div>
    </section>
  )
}
