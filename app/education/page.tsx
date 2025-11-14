import { BookOpen, GraduationCap, LineChart } from "lucide-react";

export default function EducationPage() {
  return (
    <div className="container mx-auto py-12">
      {/* Big Heading */}
      <div className="space-y-2">
        <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl">
          <span className="text-foreground">CODEWEL </span>
          <span className="bg-gradient-to-r from-green-600 to-emerald-500 bg-clip-text text-transparent">EDUCATION</span>
        </h1>
        <p className="max-w-3xl text-sm text-muted-foreground md:text-base">
          Education Hub: Empowering your trading knowledge. Explore structured learning paths, enhance skills, and gain valuable insights.
        </p>
      </div>

      {/* Three cards */}
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <Card
          icon={<BookOpen className="h-6 w-6 text-green-600" />}
          title="Novice Trader's Path"
          desc="Perfect for newcomers. Covers the basics and fundamental knowledge to start your journey."
        />
        <Card
          icon={<LineChart className="h-6 w-6 text-green-600" />}
          title="Technical Analysis Mastery"
          desc="Advance chart analysis, indicator usage and expert techniques for confident decision making."
        />
        <Card
          icon={<GraduationCap className="h-6 w-6 text-green-600" />}
          title="Professional Development"
          desc="Institutional systems, compliance, architecture and deployment best practices."
        />
      </div>

      {/* Video Library */}
      <div className="mt-12 space-y-4">
        <h2 className="text-xl font-semibold">Video Library</h2>
        <div className="aspect-video w-full overflow-hidden rounded-lg border bg-muted">
          {/* Placeholder area for embedded video */}
          <div className="flex h-full items-center justify-center text-sm text-muted-foreground">Embed demo or playlist here</div>
        </div>
      </div>
    </div>
  );
}

function Card({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="rounded-xl border bg-background p-6 shadow-sm">
      <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-md bg-green-50">
        {icon}
      </div>
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
    </div>
  );
}
