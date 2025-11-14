export default function CareersPage() {
  return (
    <div className="container py-12">
      <h1 className="text-3xl font-bold">Careers</h1>
      <p className="mt-2 text-muted-foreground">Join CodeWel.tech and help build the future of AI‑powered trading.</p>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <Role title="Senior AI Engineer" desc="Develop ML models for market prediction and optimization."/>
        <Role title="Full Stack Developer" desc="Build scalable trading platforms and delightful UIs."/>
        <Role title="Quantitative Analyst" desc="Research and develop models for strategy creation."/>
        <Role title="DevOps Engineer" desc="Own cloud infrastructure, reliability and performance."/>
      </div>
      <p className="mt-8 text-sm text-muted-foreground">Send your resume to careers@codewel.tech</p>
    </div>
  );
}

function Role({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="rounded-lg border p-6">
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
    </div>
  );
}
