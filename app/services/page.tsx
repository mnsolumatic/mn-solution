// ---------- app/services/page.tsx ----------
export default function Services() {
  return (
    <section className="space-y-12">
      <h1 className="text-3xl font-bold">Services</h1>

      <div className="space-y-6 text-gray-700">
        <div>
          <h2 className="font-semibold">Audit infrastructures & Kubernetes</h2>
          <p>Analyse architecture, sécurité, performances et organisation.</p>
        </div>

        <div>
          <h2 className="font-semibold">Administration systèmes Linux</h2>
          <p>Exploitation, supervision, durcissement et support.</p>
        </div>

        <div>
          <h2 className="font-semibold">
            Kubernetes : mise en place & migration
          </h2>
          <p>Clusters on-prem ou cloud, Helm, GitOps, CI/CD.</p>
        </div>

        <div>
          <h2 className="font-semibold">Renfort technique senior</h2>
          <p>Missions longues, accompagnement CTO / Lead Tech.</p>
        </div>
      </div>
    </section>
  )
}

