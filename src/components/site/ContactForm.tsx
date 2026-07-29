import { useForm, ValidationError } from '@formspree/react';
import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Mail, Phone, Send } from 'lucide-react';

export function ContactForm() {
  const [state, handleSubmit] = useForm('xgogrqbo');

  useEffect(() => {
    if (state.succeeded) {
      try {
        // Open the thank you page in a new tab/window. Use relative path so it works on the same site.
        if (typeof window !== 'undefined') {
          window.open('/thank-you', '_blank', 'noopener,noreferrer');
        }
      } catch (e) {
        // If popup blocked, ignore silently — user still sees the inline success message.
        // eslint-disable-next-line no-console
        console.warn('Could not open thank-you page in new tab', e);
      }
    }
  }, [state.succeeded]);

  if (state.succeeded) {
    return (
      <div className="rounded-lg border border-gold/30 bg-gold/5 p-8 text-center">
        <div className="flex justify-center mb-4">
          <div className="h-12 w-12 rounded-full bg-gold/20 flex items-center justify-center">
            <Mail className="h-6 w-6 text-gold" />
          </div>
        </div>
        <h3 className="font-serif text-2xl text-foreground">Message received!</h3>
        <p className="mt-2 text-muted-foreground">
          Thank you for reaching out. We'll get back to you soon.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
          Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          placeholder="Your name"
          className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold"
        />
        <ValidationError field="name" errors={state.errors} className="text-xs text-red-500 mt-1" />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
          Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          placeholder="your.email@example.com"
          className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold"
        />
        <ValidationError field="email" errors={state.errors} className="text-xs text-red-500 mt-1" />
      </div>

      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
          Phone Number
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          required
          placeholder="+91 XXXXX XXXXX"
          pattern="^[6-9][0-9]{9}$"
          title="Please enter a valid 10-digit phone number starting with 6-9"
          className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold"
        />
        <ValidationError field="phone" errors={state.errors} className="text-xs text-red-500 mt-1" />
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Tell us how we can help..."
          className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold resize-none"
        />
        <ValidationError field="message" errors={state.errors} className="text-xs text-red-500 mt-1" />
      </div>

      <Button
        type="submit"
        disabled={state.submitting}
        size="lg"
        w-full bg-gold text-primary-foreground hover:bg-gold-soft
      >
        <Send className="h-4 w-4 mr-2" />
        {state.submitting ? 'Sending...' : 'Send Message'}
      </Button>
    </form>
  );
}
