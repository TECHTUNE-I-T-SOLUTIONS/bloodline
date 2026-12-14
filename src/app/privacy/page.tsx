export const metadata = {
  title: "Privacy Policy",
  description: "How BLOODLINE collects, uses and protects your information.",
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 md:px-6">
      <span className="eyebrow">Legal</span>
      <h1 className="font-display text-4xl font-bold md:text-5xl">Privacy Policy</h1>
      <p className="mt-2 text-sm text-muted-foreground">Last updated: {new Date().getFullYear()}</p>

      <div className="mt-8 space-y-8">
        <section>
          <h2 className="font-display text-2xl font-bold">1. Introduction</h2>
          <p className="mt-3 text-muted-foreground">
            BLOODLINE ("we", "us", "our") respects your privacy. This policy
            explains what information we collect, how we use it and the choices
            you have. By using the site you agree to this policy.
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl font-bold">2. Information we collect</h2>
          <p className="mt-3 text-muted-foreground">
            We collect the content you submit (comments, likes) and basic
            technical data needed to operate the site (such as anonymous
            session identifiers and server logs). We do not collect names,
            email addresses or payment details from readers.
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl font-bold">3. How we use information</h2>
          <p className="mt-3 text-muted-foreground">
            We use collected information to display comments and like counts,
            to keep the site secure, and to improve the reading experience.
            We do not sell or share personal data with third parties.
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl font-bold">4. Cookies and sessions</h2>
          <p className="mt-3 text-muted-foreground">
            Anonymous reader sessions are stored in cookies so that likes and
            comments can be attributed correctly. You can clear these at any
            time through your browser settings.
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl font-bold">5. Data retention</h2>
          <p className="mt-3 text-muted-foreground">
            Comments and likes are retained for as long as the associated
            article remains published. You may request removal of a comment by
            contacting us.
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl font-bold">6. Your rights</h2>
          <p className="mt-3 text-muted-foreground">
            You may request access to, correction of, or deletion of the
            information associated with your anonymous session. Contact us to
            make a request.
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl font-bold">7. Contact</h2>
          <p className="mt-3 text-muted-foreground">
            Questions about this policy? Visit our{" "}
            <a href="/contact" className="text-blood underline">contact page</a>.
          </p>
        </section>
      </div>
    </main>
  );
}
