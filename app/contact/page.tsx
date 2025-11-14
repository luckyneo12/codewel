import { Button } from "@/components/ui/button";
import { Facebook, Twitter, Linkedin, Mail, Phone, MapPin, Clock, ArrowRight } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="container mx-auto py-12 md:py-16">
      {/* Hero */}
      <div className="rounded-2xl border bg-background p-6 md:p-10">
        <div className="grid gap-6 md:grid-cols-[1.2fr,2fr] md:items-start">
          <div className="space-y-3">
            <h1 className="text-3xl font-extrabold tracking-tight md:text-5xl">
              We Would Love to Hear from You
            </h1>
            <div className="flex items-center gap-2 pt-1">
              <a aria-label="Email" href="mailto:contact@codewel.tech" className="inline-flex h-10 w-10 items-center justify-center rounded-full border hover:bg-muted">
                <Mail className="h-4 w-4" />
              </a>
              <a aria-label="Call" href="tel:+918012345678" className="inline-flex h-10 w-10 items-center justify-center rounded-full border hover:bg-muted">
                <Phone className="h-4 w-4" />
              </a>
              <a aria-label="LinkedIn" href="#" className="inline-flex h-10 w-10 items-center justify-center rounded-full border hover:bg-muted">
                <Linkedin className="h-4 w-4" />
              </a>
              <a aria-label="Twitter" href="#" className="inline-flex h-10 w-10 items-center justify-center rounded-full border hover:bg-muted">
                <Twitter className="h-4 w-4" />
              </a>
              <a aria-label="Facebook" href="#" className="inline-flex h-10 w-10 items-center justify-center rounded-full border hover:bg-muted">
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>
          <p className="text-sm text-muted-foreground md:text-base">
            Thank you for your interest in CodeWel and our mission to uplift traders with powerful, automated strategies.
            We value your thoughts, questions, and feedback. Please don’t hesitate to reach out to us; our dedicated team is here to assist you.
          </p>
        </div>
      </div>

      {/* Quick info cards */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <InfoCard icon={<MapPin className="h-5 w-5" />} title="Address" desc="Bangalore, India" />
        <InfoCard icon={<Mail className="h-5 w-5" />} title="Email" desc="contact@codewel.tech" />
        <InfoCard icon={<Phone className="h-5 w-5" />} title="Call us" desc="+91 80 1234 5678" />
        <InfoCard icon={<Clock className="h-5 w-5" />} title="Working hours" desc="Mon–Sat, 10:00am–6:00pm" />
      </div>

      {/* Image + Form */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border bg-muted/40 p-4 md:p-6">
          <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-muted" />
          <div className="mt-4 text-sm text-muted-foreground">
            Partnerships & Collaborations<br />collab@codewel.tech
          </div>
        </div>

        <form className="rounded-2xl border p-6 md:p-8 bg-background grid gap-4" action="/api/contact" method="post">
          <div className="grid gap-4 sm:grid-cols-2">
            <input className="h-11 rounded-md border px-3 text-sm" name="firstName" placeholder="First Name" required />
            <input className="h-11 rounded-md border px-3 text-sm" name="lastName" placeholder="Last Name" required />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <input className="h-11 rounded-md border px-3 text-sm" name="email" placeholder="Email" type="email" required />
            <input className="h-11 rounded-md border px-3 text-sm" name="phone" placeholder="Phone" />
          </div>
          <textarea className="min-h-32 rounded-md border px-3 py-2 text-sm" name="message" placeholder="Enter your message" required />
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <label className="flex items-center gap-2 text-sm text-muted-foreground">
              <input type="checkbox" className="h-4 w-4 rounded border" required />
              I agree with Terms of Use and Privacy Policy
            </label>
            <Button type="submit" className="inline-flex items-center gap-2">
              Send your message
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </form>
      </div>

      {/* Small feature cards */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border p-6">
          <div className="font-semibold">Volunteer Opportunities</div>
          <p className="mt-2 text-sm text-muted-foreground">Interested in contributing or making hands‑on difference? Visit our volunteer page for more info and to fill out an application.</p>
          <Button variant="outline" className="mt-4 inline-flex items-center gap-2">Visit Page <ArrowRight className="h-4 w-4" /></Button>
        </div>
        <div className="rounded-2xl border p-6">
          <div className="font-semibold">Donation Information</div>
          <p className="mt-2 text-sm text-muted-foreground">To make a donation or learn more about our vision and giving options, visit our donation page.</p>
          <Button variant="outline" className="mt-4 inline-flex items-center gap-2">Donation Page <ArrowRight className="h-4 w-4" /></Button>
        </div>
      </div>

      {/* CTA banner */}
      <div className="mt-10 rounded-2xl bg-green-600 p-8 text-center text-white">
        <h2 className="text-2xl font-semibold">Let’s Talk and Level Up Your Trading Journey</h2>
        <p className="mx-auto mt-2 max-w-3xl text-white/90">
          Your message will help us provide focused services in areas like education, trade automation and analytics.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Button variant="secondary" className="text-green-700">Call Now</Button>
          <Button className="inline-flex items-center gap-2">Book a Consultation <ArrowRight className="h-4 w-4" /></Button>
        </div>
      </div>
    </div>
  );
}

function InfoCard({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="rounded-xl border bg-background p-5">
      <div className="flex items-center gap-2 text-sm font-medium">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border bg-background">{icon}</span>
        {title}
      </div>
      <div className="mt-2 text-sm text-muted-foreground">{desc}</div>
    </div>
  );
}
