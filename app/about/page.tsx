import { Target, Megaphone, Gem } from 'lucide-react'
import type React from 'react'

export default function AboutPage() {
  return (
    <div className="container mx-auto py-12 space-y-10">
      <section>
        <div className="rounded-2xl border bg-muted/40 p-10 text-center">
          <h1 className="text-3xl font-bold">Identifying & developing solutions to fill gaps in the business world</h1>
          <p className="mx-auto mt-2 max-w-3xl text-sm text-muted-foreground">
            We build reliable, scalable algorithmic trading software so you can focus on strategy. Our suite of tools helps
            you launch, monitor and optimize with confidence.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card
            icon={<Target className="h-6 w-6 text-green-600" />}
            title="Mission"
            desc="Deliver dependable digital platforms and AI-driven trading solutions that simplify complex decisions."
          />
          <Card
            icon={<Megaphone className="h-6 w-6 text-green-600" />}
            title="Vision"
            desc="Create innovative, safe and exceptional solutions that eliminate friction for traders and institutions."
          />
          <Card
            icon={<Gem className="h-6 w-6 text-green-600" />}
            title="Core Values"
            desc="Integrity, transparency and continuous improvement to deliver measurable results."
          />
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">Why Choose CodeWel.tech</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Card title="Cutting‑Edge Technology" desc="Latest AI/ML frameworks and toolchains" />
          <Card title="Secure & Reliable" desc="Enterprise‑grade security and compliance" />
          <Card title="Proven Results" desc="Strategies backed by extensive testing" />
          <Card title="Expert Team" desc="Seasoned developers, quants and engineers" />
          <Card title="Continuous Innovation" desc="Regular updates, iterative improvements" />
        </div>
      </section>

      

      <section>
        <h2 className="text-2xl font-semibold">Success Metrics</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <Stat k="50+" t="Algo Deployments" />
          <Stat k="99.9%" t="System Uptime" />
          <Stat k="2000+" t="Hours of Education" />
          <Stat k="15+" t="Countries Served" />
          <Stat k="98%" t="Client Satisfaction" />
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">Partners</h2>
        <ul className="mt-2 grid gap-3 md:grid-cols-2 lg:grid-cols-3 text-sm text-muted-foreground">
          <li className="rounded-lg border p-4">AWS Technology Partner</li>
          <li className="rounded-lg border p-4">Google Cloud Partner</li>
          <li className="rounded-lg border p-4">Multiple Brokerage Integrations</li>
          <li className="rounded-lg border p-4">Financial Data Providers</li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">Security & Compliance</h2>
        <ul className="mt-2 grid gap-3 md:grid-cols-2 lg:grid-cols-3 text-sm text-muted-foreground">
          <li className="rounded-lg border p-4">Bank‑level data encryption</li>
          <li className="rounded-lg border p-4">Regular security audits</li>
          <li className="rounded-lg border p-4">Compliance with financial regulations</li>
          <li className="rounded-lg border p-4">Secure cloud infrastructure</li>
          <li className="rounded-lg border p-4">Data privacy protection</li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">Getting Started</h2>
        <ol className="mt-2 list-inside list-decimal space-y-2 text-sm text-muted-foreground max-w-xl">
          <li>Consultation — discuss your requirements</li>
          <li>Development — custom solution creation</li>
          <li>Deployment — implementation & support</li>
        </ol>
      </section>
    </div>
  );
}

function Card({ icon, title, desc }: { icon?: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="rounded-xl border bg-background p-6 shadow-sm">
      {icon ? (
        <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-md bg-green-50">
          {icon}
        </div>
      ) : null}
      <div className="font-semibold">{title}</div>
      <div className="mt-1 text-sm text-muted-foreground">{desc}</div>
    </div>
  );
}

function Stat({ k, t }: { k: string; t: string }) {
  return (
    <div className="rounded-lg border p-6 text-center">
      <div className="text-3xl font-bold">{k}</div>
      <div className="text-sm text-muted-foreground">{t}</div>
    </div>
  );
}
