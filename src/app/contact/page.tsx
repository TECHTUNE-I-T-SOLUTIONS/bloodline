export const metadata = {
  title: "Contact",
  description: "Get in touch with the BLOODLINE editorial team.",
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-16 md:px-6">
      <span className="eyebrow">Contact</span>
      <h1 className="font-display text-4xl font-bold md:text-5xl">Contact</h1>
      <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
        We read every message. Reach out with questions, feedback, story ideas
        or corrections.
      </p>

      <div className="mt-12 grid gap-8 md:grid-cols-2">
        <div className="space-y-4">
          <div className="rounded-xl border border-border bg-card p-6">
            <h2 className="font-display text-xl font-bold">Editorial office</h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 h-2 w-2 rounded-full bg-blood" />
                <div>
                  <p className="font-medium text-foreground">Email</p>
                  <p className="text-muted-foreground">hello@bloodline.example</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 h-2 w-2 rounded-full bg-blood" />
                <div>
                  <p className="font-medium text-foreground">Publisher</p>
                  <p className="text-muted-foreground">BLOODLINE Editorial</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 h-2 w-2 rounded-full bg-blood" />
                <div>
                  <p className="font-medium text-foreground">Response time</p>
                  <p className="text-muted-foreground">Within 2 business days</p>
                </div>
              </li>
            </ul>
          </div>
          <div className="rounded-xl border border-border bg-card p-6">
            <h2 className="font-display text-xl font-bold">Contributions</h2>
            <p className="mt-3 text-sm text-muted-foreground">
              We welcome personal stories and guest essays. Please include a
              short pitch and a sample paragraph in your message.
            </p>
          </div>
        </div>

        <form className="rounded-xl border border-border bg-card p-6">
          <h2 className="font-display text-xl font-bold">Send a message</h2>
          <div className="mt-4 space-y-3">
            <input placeholder="Your name" className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-blood focus:ring-2 focus:ring-blood/20" />
            <input type="email" placeholder="Your email" className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-blood focus:ring-2 focus:ring-blood/20" />
            <textarea rows={5} placeholder="Your message" className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-blood focus:ring-2 focus:ring-blood/20" />
          </div>
          <button type="button" className="mt-4 rounded-full bg-blood px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-blood-dark">
            Send message
          </button>
        </form>
      </div>
    </main>
  );
}
