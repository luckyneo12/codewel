import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  RocketIcon,
  LightningBoltIcon,
  BarChartIcon,
  CodeIcon,
  MagicWandIcon,
  LockClosedIcon,
} from "@radix-ui/react-icons"
import {
  Cpu,
  Wrench,
  ScanLine,
  ShieldCheck,
  Database,
  GraduationCap,
  BarChart3,
  Gauge,
} from "lucide-react"

import { BentoCard, BentoGrid } from "@/components/ui/bento-grid"
import { Highlighter } from "@/components/ui/highlighter";

const features = [
  {
    Icon: MagicWandIcon,
    name: "AI-Powered Algorithms",
    description: "Advanced machine learning models that adapt to market conditions in real-time for optimal trading performance.",
    href: "/services",
    cta: "View Strategies",
    background: <div className="absolute -right-20 -top-20 opacity-60 bg-gradient-to-br from-purple-500 to-blue-600 rounded-full w-64 h-64 blur-3xl" />,
    className: "lg:row-start-1 lg:row-end-3 lg:col-start-1 lg:col-end-2",
  },
  {
    Icon: RocketIcon,
    name: "Lightning Execution",
    description: "Ultra-low latency trade execution with 99.9% uptime ensuring you never miss a trading opportunity.",
    href: "/performance",
    cta: "See Performance",
    background: <div className="absolute -right-20 -top-20 opacity-60 bg-gradient-to-br from-orange-500 to-red-600 rounded-full w-64 h-64 blur-3xl" />,
    className: "lg:col-start-2 lg:col-end-3 lg:row-start-1 lg:row-end-2",
  },
  {
    Icon: LockClosedIcon,
    name: "Enterprise Security",
    description: "Bank-level encryption and multi-layered security protocols to protect your data and investments.",
    href: "/security",
    cta: "Learn More",
    background: <div className="absolute -right-20 -top-20 opacity-60 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full w-64 h-64 blur-3xl" />,
    className: "lg:col-start-2 lg:col-end-3 lg:row-start-2 lg:row-end-3",
  },
  {
    Icon: BarChartIcon,
    name: "Real-Time Analytics",
    description: "Comprehensive dashboard with live market data, performance metrics, and advanced charting tools.",
    href: "/analytics",
    cta: "View Demo",
    background: <div className="absolute -right-20 -top-20 opacity-60 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-full w-64 h-64 blur-3xl" />,
    className: "lg:col-start-3 lg:col-end-4 lg:row-start-1 lg:row-end-2",
  },
  {
    Icon: LightningBoltIcon,
    name: "High Frequency Ready",
    description: "Built for high-frequency trading with microsecond precision and scalable infrastructure.",
    href: "/technology",
    cta: "Tech Specs",
    background: <div className="absolute -right-20 -top-20 opacity-60 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-full w-64 h-64 blur-3xl" />,
    className: "lg:col-start-3 lg:col-end-4 lg:row-start-2 lg:row-end-3",
  },
  {
    Icon: CodeIcon,
    name: "Custom Development",
    description: "Tailored solutions and white-label platforms designed specifically for your trading needs.",
    href: "/custom",
    cta: "Get Quote",
    background: <div className="absolute -right-20 -top-20 opacity-60 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full w-64 h-64 blur-3xl" />,
    className: "lg:col-start-1 lg:col-end-4 lg:row-start-3 lg:row-end-4",
  },
]

function CodeWelFeatures() {
  return (
    <section className="w-full py-20 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-950">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold tracking-tight mb-4">
            Why Choose <span className="text-blue-600">CodeWel.tech</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Experience the future of algorithmic trading with our cutting-edge technology stack
            and proven track record of delivering exceptional results.
          </p>
        </div>
        
         <BentoGrid className="lg:grid-rows-3">
      {features.map((feature) => (
        <BentoCard key={feature.name} {...feature} />
      ))}
    </BentoGrid>

        <div className="text-center mt-12">
          <Button asChild>
            <Link href="/contact" className="px-8 py-3 text-base">
              Start Your Journey Today
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="container mx-auto py-16 md:py-24">
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-sm uppercase tracking-widest text-primary">Welcome to CodeWel</p>
          <h1 className="mt-2 text-4xl font-bold md:text-6xl">Your  <Highlighter action="underline" color="#FF9800">Gateway to Advanced  </Highlighter>Algo Trading</h1>
          <p className="mt-4 text-muted-foreground md:text-lg">
            Unlock your trading potential with CodeWel. Execute trades automatically, save time and capitalize on
            opportunities with advanced algorithmic trading solutions.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a href="tel:+919326700927" className="rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white">Call Us Now: +91 93267 00927</a>
            <Button asChild variant="outline">
              <Link href="/pricing">View Plans (INR)</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Supported brokers */}
      <section className="container mx-auto pb-6">
        <div className="rounded-xl border bg-muted/40 p-6">
          <div className="text-center text-sm font-medium text-muted-foreground">Our Supported Brokers</div>
          <div className="mx-auto mt-4 grid max-w-5xl grid-cols-3 gap-4 sm:grid-cols-6">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="h-10 rounded-md bg-muted" />
            ))}
          </div>
        </div>
      </section>

      {/* CodeWel Features */}
      <CodeWelFeatures />

      {/* Next generation platform tiles */}
      <section className="container mx-auto py-12">
        <div className="text-center">
          <h2 className="text-2xl font-semibold">The Next Generation Digital Algo Trading Platform</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <Tile title="Easy to Use Platform" desc="Clean UI, quick onboarding and streamlined flows." />
            <Tile title="Best Platform" desc="Engineered for performance, reliability and scale." />
            <Tile title="Fool Proof Security" desc="Bank‑level encryption and hardened infrastructure." />
          </div>
        </div>
      </section>

      {/* Precision narrative */}
      <section className="container mx-auto py-12">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-2xl font-semibold">Empower Your Investments with Algorithmic Precision</h2>
          <p className="mt-3 text-muted-foreground">
            Explore our cutting‑edge platform. Execute trades with algorithmic precision and make informed decisions at
            speed. With years of experience in trading and software, we bring unmatched expertise to accelerate your success.
          </p>
          <div className="mt-6 flex items-center justify-center gap-4">
            <Button asChild>
              <Link href="/contact">Get Your Algo</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/education">Explore Education</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Binance Grid Strategy */}
      <section className="bg-muted/40 py-16">
        <div className="container mx-auto">
          <div className="mx-auto max-w-5xl">
            <div className="text-center">
              <h2 className="text-2xl font-semibold">Advanced Grid Trading Strategy</h2>
              <p className="mx-auto mt-2 max-w-2xl text-muted-foreground">
                Automate your trading with our sophisticated Binance Grid Strategy - designed to capitalize on market volatility
              </p>
            </div>

            <div className="mt-10 grid gap-8 md:grid-cols-2">
              {/* Left side - Visual representation */}
              <div className="rounded-xl border bg-white p-6 shadow-sm dark:bg-gray-900">
                <div className="relative h-64 w-full overflow-hidden rounded-lg bg-gray-100 dark:bg-gray-800">
                  {/* Placeholder for grid visualization */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="grid h-48 w-48 grid-cols-3 grid-rows-3 gap-1">
                      {Array.from({ length: 9 }).map((_, i) => (
                        <div 
                          key={i} 
                          className={`flex items-center justify-center rounded border ${
                            i === 4 
                              ? 'border-green-500 bg-green-50 dark:bg-green-900/30' 
                              : 'border-gray-200 dark:border-gray-700'
                          }`}
                        >
                          {i === 4 ? 'Entry' : ''}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="mt-4 text-center text-sm text-muted-foreground">
                  Visual representation of grid trading levels
                </div>
              </div>

              {/* Right side - Features */}
              <div>
                <h3 className="text-lg font-medium">Why Choose Our Grid Strategy?</h3>
                <ul className="mt-4 space-y-3">
                  <li className="flex items-start">
                    <svg className="h-5 w-5 shrink-0 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="ml-2">Automated buy/sell orders at predefined price levels</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="h-5 w-5 shrink-0 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="ml-2">Ideal for ranging markets with clear support/resistance</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="h-5 w-5 shrink-0 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="ml-2">Customizable grid spacing based on volatility</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="h-5 w-5 shrink-0 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="ml-2">24/7 operation without emotional trading</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="h-5 w-5 shrink-0 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="ml-2">Real-time performance tracking and analytics</span>
                  </li>
                </ul>
                <div className="mt-6">
                  <Button asChild className="w-full sm:w-auto">
                    <Link href="/contact">Start Grid Trading</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Differentiators */}
      <section className="container mx-auto py-12">
        <h3 className="text-xl font-semibold">We are different.</h3>
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Tile title="Secure & Reliable Infrastructure" desc="State‑of‑the‑art security with 24/7 protection." />
          <Tile title="Unlock Limitless Possibilities" desc="Craft, test and fine‑tune strategies for your goals." />
          <Tile title="Seamless Integration" desc="AI, ML and analytics to adapt with agility and precision." />
          <Tile title="Educational Resources" desc="Workshops, tutorials and a growing knowledge library." />
        </div>
      </section>

      {/* Services summary */}
      <section className="container mx-auto py-12">
        <div className="text-center">
          <h2 className="text-2xl font-semibold">Our Valued Service</h2>
        </div>
        <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border bg-background p-6 shadow-sm">
            <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-md bg-green-50">
              <Cpu className="h-6 w-6 text-green-600" />
            </div>
            <div className="font-semibold">Algorithmic Trading Strategies</div>
            <div className="mt-1 text-sm text-muted-foreground">Unlock the potential of automated trading with a range of algorithmic strategies tailored to your objectives.</div>
          </div>
          <div className="rounded-xl border bg-background p-6 shadow-sm">
            <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-md bg-green-50">
              <Wrench className="h-6 w-6 text-green-600" />
            </div>
            <div className="font-semibold">Custom Strategy Development</div>
            <div className="mt-1 text-sm text-muted-foreground">Create strategies that align with your unique goals and risk appetite, enhancing your edge in the market.</div>
          </div>
          <div className="rounded-xl border bg-background p-6 shadow-sm">
            <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-md bg-green-50">
              <ScanLine className="h-6 w-6 text-green-600" />
            </div>
            <div className="font-semibold">Technical Analysis Tools</div>
            <div className="mt-1 text-sm text-muted-foreground">Leverage advanced tools to analyze market trends, patterns, and indicators for informed decision-making.</div>
          </div>
          <div className="rounded-xl border bg-background p-6 shadow-sm">
            <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-md bg-green-50">
              <ShieldCheck className="h-6 w-6 text-green-600" />
            </div>
            <div className="font-semibold">Risk Management Solutions</div>
            <div className="mt-1 text-sm text-muted-foreground">Implement effective risk management strategies to safeguard your investments and optimize returns.</div>
          </div>
          <div className="rounded-xl border bg-background p-6 shadow-sm">
            <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-md bg-green-50">
              <Gauge className="h-6 w-6 text-green-600" />
            </div>
            <div className="font-semibold">Automated Portfolio Management</div>
            <div className="mt-1 text-sm text-muted-foreground">Streamline portfolio adjustments and trading activities with automated management solutions.</div>
          </div>
          <div className="rounded-xl border bg-background p-6 shadow-sm">
            <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-md bg-green-50">
              <GraduationCap className="h-6 w-6 text-green-600" />
            </div>
            <div className="font-semibold">Educational Workshops</div>
            <div className="mt-1 text-sm text-muted-foreground">Enhance your trading skills and knowledge through informative workshops covering various strategies and analysis techniques.</div>
          </div>
          <div className="rounded-xl border bg-background p-6 shadow-sm">
            <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-md bg-green-50">
              <Database className="h-6 w-6 text-green-600" />
            </div>
            <div className="font-semibold">DMAT Account Open</div>
            <div className="mt-1 text-sm text-muted-foreground">Stay updated with comprehensive market insights and research reports to make well‑grounded trading choices.</div>
          </div>
          <div className="rounded-xl border bg-background p-6 shadow-sm">
            <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-md bg-green-50">
              <BarChart3 className="h-6 w-6 text-green-600" />
            </div>
            <div className="font-semibold">Performance Analytics</div>
            <div className="mt-1 text-sm text-muted-foreground">Gain deep insights into your trading performance through analytics that help refine and optimize your strategies.</div>
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section className="Learn More About Us In Numbers mx-auto py-12">
        <h2 className="text-2xl font-semibold text-center">Learn More About Us In Numbers</h2>
        <div className="mx-auto mt-8 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <Stat k="11+" t="Years" />
          <Stat k="15+" t="Team Size" />
          <Stat k="70+" t="Projects" />
          <Stat k="1,200+" t="Clients" />
        </div>
      </section>

      {/* Process */}
      <section className="container mx-auto py-12">
        <h2 className="text-2xl font-semibold text-center">Our Platform Working Process</h2>
        <div className="mx-auto mt-8 grid max-w-4xl gap-6 md:grid-cols-3">
          <Tile title="1. Choose Your Plan" desc="Select the plan that fits your goals and preferences." />
          <Tile title="2. Select Your Strategy" desc="Pick from strategies curated for different objectives." />
          <Tile title="3. Enjoy Trading" desc="We execute your chosen strategy and simplify the journey." />
        </div>
      </section>

      {/* Broker advantages */}
      <section className="container mx-auto py-12">
        <div className="rounded-xl border p-6">
          <h2 className="text-2xl font-semibold text-center">Open Account with our Partner Broker and Get Advantages</h2>
          <div className="mx-auto mt-6 grid max-w-4xl gap-3 text-sm text-muted-foreground sm:grid-cols-2">
            <div>• Lowest Brokerage</div>
            <div>• Advanced Trading Tools</div>
            <div>• Dedicated Support</div>
            <div>• Educational Resources</div>
            <div>• Market Research</div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="container  mx-auto pb-16">
        <div className="rounded-xl bg-green-600 p-8 text-center text-white">
          <div className="text-lg font-semibold">Empowering Your Trades with CodeWel&apos;s Precision</div>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-4">
            <a href="tel:+919326700927" className="rounded-md bg-white px-4 py-2 text-sm font-medium text-green-700">Call +91 93267 00927</a>
            <a href="/contact" className="rounded-md border border-white px-4 py-2 text-sm font-medium">Book a Consultation</a>
          </div>
        </div>
      </section>
    </main>
  );
}

function Tile({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="rounded-xl border bg-background p-6 shadow-sm">
      <div className="font-semibold">{title}</div>
      <div className="mt-2 text-sm text-muted-foreground">{desc}</div>
    </div>
  );
}

function Stat({ k, t }: { k: string; t: string }) {
  return (
    <div className="rounded-lg border p-6 text-center">
      <div className="text-3xl font-bold">{k}</div>
      <div className="mt-1 text-sm text-muted-foreground">{t}</div>
    </div>
  );
}
