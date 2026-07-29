import { useForm, ValidationError } from '@formspree/react';
import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Mail, Send } from 'lucide-react';

type FieldName = 'name' | 'email' | 'phone' | 'message';

type FieldErrors = Record<FieldName, string>;

type FieldTouched = Record<FieldName, boolean>;

export function ContactForm() {
  const [state, handleSubmit] = useForm('xgogrqbo');

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [touched, setTouched] = useState<FieldTouched>({
    name: false,
    email: false,
    phone: false,
    message: false,
  });

  const popupRef = useRef<Window | null>(null);

  const handleSubmitClick = () => {
    // Open a blank tab on the click event (a user gesture). This avoids many popup blockers.
    if (typeof window !== 'undefined') {
      try {
        popupRef.current = window.open('', '_blank', 'noopener,noreferrer');
      } catch (e) {
        // ignore
      }
    }
  };

  useEffect(() => {
    if (state.succeeded) {
      try {
        // If a blank tab was opened during click, navigate it to the thank-you page; otherwise open a new tab.
        if (popupRef.current && !popupRef.current.closed) {
          popupRef.current.location.href = '/thank-you';
          popupRef.current = null;
        } else if (typeof window !== 'undefined') {
          window.open('/thank-you', '_blank', 'noopener,noreferrer');
        }
      } catch (e) {
        // If popup blocked or navigation failed, ignore — user still sees inline success.
        // eslint-disable-next-line no-console
        console.warn('Could not open thank-you page in new tab', e);
      }
    }
  }, [state.succeeded]);

  useEffect(() => {
    // If submission completed but not succeeded, close any opened blank tab to avoid leaving an empty tab open.
    if (!state.submitting && !state.succeeded && popupRef.current && !popupRef.current.closed) {
      try {
        popupRef.current.close();
      } catch (e) {
        // ignore
      }
      popupRef.current = null;
    }
  }, [state.submitting, state.succeeded]);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^(?:\+91[-\s]?|0)?[6-9][0-9]{9}$/;

  const validateField = (field: FieldName, value: string) => {
    switch (field) {
      case 'name':
        return value.trim() ? '' : 'Please enter your name.';
      case 'email':
        if (!value.trim()) return 'Please enter your email address.';
        return emailRegex.test(value) ? '' : 'Please enter a valid email address.';
      case 'phone':
        if (!value.trim()) return 'Please enter your phone number.';
        return phoneRegex.test(value) ? '' : 'Please enter a valid Indian phone number.';
      case 'message':
        return value.trim() ? '' : 'Please write a short message.';
      default:
        return '';
    }
  };

  const handleFieldChange = (field: FieldName, setter: (value: string) => void) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const value = event.target.value;
    setter(value);
    setTouched((prev) => ({ ...prev, [field]: true }));
    setFieldErrors((prev) => ({ ...prev, [field]: validateField(field, value) }));
  };

  const handleFieldBlur = (field: FieldName) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setFieldErrors((prev) => ({ ...prev, [field]: validateField(field, field === 'name' ? name : field === 'email' ? email : field === 'phone' ? phone : message) }));
  };

  const isFormValid = !validateField('name', name) && !validateField('email', email) && !validateField('phone', phone) && !validateField('message', message);
  const hasInteracted = Object.values(touched).some(Boolean);
  const showFormHint = hasInteracted && !isFormValid;

  const getInputClassName = (field: FieldName) => {
    const invalid = touched[field] && Boolean(fieldErrors[field]);
    return `w-full rounded-lg border px-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 ${invalid
      ? 'border-red-500 bg-red-50/50 focus:ring-red-500/50 focus:border-red-500'
      : 'border-border bg-background focus:ring-gold/50 focus:border-gold'}`;
  };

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
          value={name}
          onChange={handleFieldChange('name', setName)}
          onBlur={handleFieldBlur('name')}
          placeholder="Your name"
          aria-invalid={touched.name && Boolean(fieldErrors.name)}
          className={getInputClassName('name')}
        />
        {touched.name && fieldErrors.name ? (
          <p className="mt-1 text-xs text-red-500">{fieldErrors.name}</p>
        ) : null}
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
          value={email}
          onChange={handleFieldChange('email', setEmail)}
          onBlur={handleFieldBlur('email')}
          placeholder="your.email@example.com"
          aria-invalid={touched.email && Boolean(fieldErrors.email)}
          className={getInputClassName('email')}
        />
        {touched.email && fieldErrors.email ? (
          <p className="mt-1 text-xs text-red-500">{fieldErrors.email}</p>
        ) : null}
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
          value={phone}
          onChange={handleFieldChange('phone', setPhone)}
          onBlur={handleFieldBlur('phone')}
          placeholder="+91 9123456789"
          pattern="^(?:\\+91[-\\s]?|0)?[6-9][0-9]{9}$"
          title="Enter a 10-digit phone number (optionally prefixed with +91 or 0)."
          aria-invalid={touched.phone && Boolean(fieldErrors.phone)}
          className={getInputClassName('phone')}
        />
        {touched.phone && fieldErrors.phone ? (
          <p className="mt-1 text-xs text-red-500">{fieldErrors.phone}</p>
        ) : null}
        <ValidationError field="phone" errors={state.errors} className="text-xs text-red-500 mt-1" />
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={message}
          onChange={handleFieldChange('message', setMessage)}
          onBlur={handleFieldBlur('message')}
          placeholder="Tell us how we can help..."
          aria-invalid={touched.message && Boolean(fieldErrors.message)}
          className={`${getInputClassName('message')} resize-none`}
        />
        {touched.message && fieldErrors.message ? (
          <p className="mt-1 text-xs text-red-500">{fieldErrors.message}</p>
        ) : null}
        <ValidationError field="message" errors={state.errors} className="text-xs text-red-500 mt-1" />
      </div>

      {showFormHint ? (
        <p className="text-sm text-muted-foreground">
          Please complete every field correctly to enable the Send Message button.
        </p>
      ) : null}

      <Button
        type="submit"
        onClick={handleSubmitClick}
        disabled={!isFormValid || state.submitting}
        size="lg"
        variant="default"
        className="px-6 min-w-[180px] inline-flex items-center justify-center"
      >
        <Send className="h-4 w-4 mr-2" />
        {state.submitting ? 'Sending...' : 'Send Message'}
      </Button>
    </form>
  );
}
