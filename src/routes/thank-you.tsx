import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";

export const Route = createFileRoute("/thank-you")({
  head: () => ({
    meta: [
      { title: "Thank you — The Study Zone Library" },
      { name: "description", content: "Thanks for contacting The Study Zone Library. We'll get back to you shortly." },
    ],
  }),
  component: ThankYouPage,
});

function ThankYouPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="mx-auto max-w-4xl px-6 py-24 text-center">
        <div className="rounded-2xl border border-border/60 bg-surface/60 p-14">
          <h1 className="font-serif text-4xl md:text-5xl">Thank you!</h1>
          <p className="mt-4 text-lg text-muted-foreground">Your message has been received. We'll respond as soon as we can.</p>
          <p className="mt-6 text-sm text-muted-foreground">You may now close this tab.</p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

export default ThankYouPage;
