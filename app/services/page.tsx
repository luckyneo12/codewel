import { Bot, ChartLine, Cpu, Database, ScanLine, Wrench } from "lucide-react";

export default function ServicesPage() {
  return (
    <div className="container  mx-auto py-12">
      {/* Intro */}
      <div className="text-center">
        <p className="text-sm uppercase tracking-widest text-primary">What we do</p>
        <h1 className="mt-2 text-3xl font-bold">Our Comprehensive Services</h1>
        <p className="mx-auto mt-2 max-w-3xl text-sm text-muted-foreground">
          Empowering your trading journey with AI-driven solutions. Engineered for reliability, performance and scale.
        </p>
      </div>

      {/* Six icon tiles */}
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        <Tile icon={<Cpu className="h-6 w-6 text-green-600" />} title="Algo Strategy Development" desc="Custom strategies, ML-driven signals, robust risk systems." />
        <Tile icon={<ChartLine className="h-6 w-6 text-green-600" />} title="Live Algo Trading" desc="Execution gateways, broker routing, latency-aware flows." />
        <Tile icon={<Database className="h-6 w-6 text-green-600" />} title="Demat & Account Assistance" desc="Onboarding guidance and trading account enablement." />
        <Tile icon={<ScanLine className="h-6 w-6 text-green-600" />} title="Market Scanner Services" desc="Realtime screeners, alerts, custom watchlists and rules." />
        <Tile icon={<Wrench className="h-6 w-6 text-green-600" />} title="Tool Development" desc="Backtesters, analytics dashboards and reporting tools." />
        <Tile icon={<Bot className="h-6 w-6 text-green-600" />} title="Indicator Development" desc="Custom indicators for your platform and workflows." />
      </div>

      {/* Feature section 1 */}
      <div className="mt-16 grid items-center gap-8 md:grid-cols-2">
        <div className="rounded-xl border bg-muted/40 p-6">
          <div className="aspect-[4/3] w-full rounded-md bg-muted" />
        </div>
        <div>
          <h2 className="text-2xl font-semibold">Embark on Your Trading Journey with Confidence</h2>
          <p className="mt-3 text-sm text-muted-foreground">Insights, guidance and technology you need to get started.</p>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>• Paper trading and walkthroughs</li>
            <li>• Strategy knowledge roadmap</li>
            <li>• Follow the process basics</li>
            <li>• Continuous support and learning</li>
          </ul>
        </div>
      </div>

      {/* Feature section 2 */}
      <div className="mt-16 grid items-center gap-8 md:grid-cols-2">
        <div className="order-2 md:order-1">
          <h2 className="text-2xl font-semibold">Software & Strategy Development</h2>
          <p className="mt-3 text-sm text-muted-foreground">From backtesting to deployment with confidence and control.</p>
          <a href="/contact" className="mt-4 inline-block rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">Talk to Expert</a>
        </div>
        <div className="order-1 rounded-xl border bg-muted/40 p-6 md:order-2">
          <div className="aspect-[4/3] w-full rounded-md bg-muted" />
        </div>
      </div>

      {/* Green CTA band */}
      <div className="mt-16 rounded-xl bg-green-600 p-8 text-center text-white">
        <div className="text-lg font-semibold">Still Confused? Get a call from our expert.</div>
        <a href="/contact" className="mt-4 inline-block rounded-md bg-white px-4 py-2 text-sm font-medium text-green-700">Request a Call</a>
      </div>
    </div>
  );
}

function Tile({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="rounded-xl border bg-background p-6 shadow-sm">
      <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-md bg-green-50">
        {icon}
      </div>
      <div className="font-semibold">{title}</div>
      <div className="mt-1 text-sm text-muted-foreground">{desc}</div>
    </div>
  );
}
