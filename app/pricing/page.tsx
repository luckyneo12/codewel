export default function PricingPage() {
  return (
    <div className="container mx-auto py-12">
      {/* Heading */}
      <div className="text-center">
        <h1 className="text-2xl font-semibold md:text-3xl">Explore Pricing Plans</h1>
        <p className="mt-2 text-sm text-muted-foreground">Tailored solutions for every trading journey</p>
      </div>

      {/* Centered subscription card */}
      <div className="mx-auto mt-8 max-w-xl">
        <div className="overflow-hidden rounded-lg border shadow-sm">
          <div className="bg-green-600 px-6 py-3 text-center font-medium text-white">Subscription</div>
          <ul className="divide-y">
            {[
              'We share Profitable Strategies',
              'Works on all Segments',
              'Fully Automated Live Trading',
              'Can Upsize/Downsize lot(s)',
              'No need to stay in front of screen',
              'No Hassle of Buy / Position level details',
              'You can trade on several brokers',
              'Telephone, Email, WhatsApp, JIRA Support',
              'Get Any 2 Stocks Strategies (free) lifetime Subscription',
              'Prices From ₹500 to ₹3000 INR',
            ].map((row) => (
              <li key={row} className="bg-background px-6 py-3 text-sm">{row}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Contact Form (two-column) */}
      <div className="mx-auto mt-12 max-w-5xl">
        <div className="h-px bg-border" />
        <form action="/api/contact" method="post" className="mt-8 grid gap-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="grid gap-2">
              <label className="text-sm font-medium">Name*</label>
              <input name="name" required className="h-10 rounded-md border px-3 text-sm" placeholder="Full name" />
            </div>
            <div className="grid gap-2">
              <label className="text-sm font-medium">Phone*</label>
              <input name="phone" required className="h-10 rounded-md border px-3 text-sm" placeholder="+91-..." />
            </div>
            <div className="grid gap-2">
              <label className="text-sm font-medium">Email*</label>
              <input type="email" name="email" required className="h-10 rounded-md border px-3 text-sm" placeholder="you@example.com" />
            </div>
            <div className="grid gap-2">
              <label className="text-sm font-medium">Inquiry For*</label>
              <div className="grid grid-cols-2 gap-2 text-sm md:grid-cols-3">
                {['Algo', 'Indicator', 'Scanner', 'Strategy Development', 'Broker/Integration', 'API'].map((x) => (
                  <label key={x} className="flex items-center gap-2">
                    <input type="checkbox" name="inquiry[]" value={x} />
                    <span>{x}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="grid gap-2 md:col-span-2">
              <label className="text-sm font-medium">Message Details</label>
              <textarea name="message" rows={5} className="rounded-md border p-3 text-sm" placeholder="Tell us about your requirement" />
            </div>
            <div className="grid gap-2 max-md:col-span-1 md:col-span-1">
              <label className="text-sm font-medium">Timeline</label>
              <select name="timeline" className="h-10 rounded-md border px-3 text-sm">
                {['Within 1 Week', 'Within 2 Weeks', 'Within 1 Month', 'Flexible'].map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <button type="submit" className="h-10 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground">Submit</button>
          </div>
        </form>
      </div>

      {/* Technical Analysis Meter */}
      <div className="mx-auto mt-12 max-w-5xl">
        <div className="flex items-center gap-4">
          <div className="h-px flex-1 bg-border" />
          <h2 className="text-center text-xl font-semibold">Technical Analysis Meter</h2>
          <div className="h-px flex-1 bg-border" />
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <MeterCard title="Technical Analysis for Bank Nifty" />
          <MeterCard title="Technical Analysis for Nifty" />
        </div>
      </div>
    </div>
  );
}

function MeterCard({ title }: { title: string }) {
  return (
    <div className="rounded-lg border p-6">
      <div className="mb-4 text-sm font-medium">{title}</div>
      <div className="h-48 rounded-md bg-muted" />
    </div>
  );
}
