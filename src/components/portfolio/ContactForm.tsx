import { useRef, useState, type ChangeEvent, type FocusEvent, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import {
  CONTACT_LIMITS,
  type ContactFieldErrors,
  type ContactPayload,
} from '@/types/contact.type';
import { sendContactMessage } from '../../../services/contact.service';
import { validateContactForm } from '../../../services/validate.service';

type ContactFieldName = keyof ContactFieldErrors;

interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
  companyWebsite: string;
}

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
  companyWebsite: '',
};

const FIELD_ORDER: readonly ContactFieldName[] = ['name', 'email', 'subject', 'message'];

export function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const subjectRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const toPayload = (formValues: ContactFormValues): ContactPayload => ({
    name: formValues.name,
    email: formValues.email,
    subject: formValues.subject,
    message: formValues.message,
  });

  const focusFirstInvalidField = (errors: ContactFieldErrors): void => {
    const fieldRefs: Record<ContactFieldName, HTMLInputElement | HTMLTextAreaElement | null> = {
      name: nameRef.current,
      email: emailRef.current,
      subject: subjectRef.current,
      message: messageRef.current,
    };

    for (const fieldName of FIELD_ORDER) {
      if (errors[fieldName]) {
        fieldRefs[fieldName]?.focus();
        return;
      }
    }
  };

  const handleFieldChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ): void => {
    const { name, value } = event.target;
    setValues((previous) => ({ ...previous, [name]: value }));

    if (name in fieldErrors) {
      const fieldName = name as ContactFieldName;
      if (fieldErrors[fieldName]) {
        setFieldErrors((previous) => ({ ...previous, [fieldName]: undefined }));
      }
    }

    if (statusMessage) {
      setStatusMessage(null);
    }
  };

  const handleFieldBlur = (
    event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>,
  ): void => {
    const fieldName = event.target.name as ContactFieldName;
    if (!FIELD_ORDER.includes(fieldName)) return;

    const validation = validateContactForm(toPayload(values));
    setFieldErrors((previous) => ({
      ...previous,
      [fieldName]: validation.errors[fieldName],
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();

    // Silently accept honeypot submissions without hitting the backend.
    if (values.companyWebsite.trim().length > 0) {
      setValues(INITIAL_VALUES);
      setFieldErrors({});
      setStatusMessage({
        type: 'success',
        text: 'Thank you for your message. I will get back to you soon.',
      });
      return;
    }

    const validation = validateContactForm(toPayload(values));
    if (!validation.isValid) {
      setFieldErrors(validation.errors);
      setStatusMessage({
        type: 'error',
        text: 'Please fix the highlighted fields before sending.',
      });
      focusFirstInvalidField(validation.errors);
      return;
    }

    setIsSubmitting(true);
    setFieldErrors({});
    setStatusMessage(null);

    try {
      const response = await sendContactMessage(toPayload(values));
      const successText =
        response.message || 'Your message was sent. Thank you for reaching out.';
      setValues(INITIAL_VALUES);
      setStatusMessage({ type: 'success', text: successText });
      toast.success(successText);
    } catch (err) {
      const errorText =
        err instanceof Error
          ? err.message
          : 'We could not send your message right now. Please try again.';
      setStatusMessage({ type: 'error', text: errorText });
      toast.error(errorText);
    } finally {
      setIsSubmitting(false);
    }
  };

  const invalidClass =
    'border-rose-500 focus-visible:border-rose-400 focus-visible:ring-rose-400/30';

  return (
    <form
      method="post"
      noValidate
      aria-labelledby="contact-form-heading"
      onSubmit={handleSubmit}
      className="space-y-5"
    >
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-company-website">Leave this field empty</label>
        <input
          id="contact-company-website"
          name="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.companyWebsite}
          onChange={handleFieldChange}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="contact-name">Your Name</Label>
          <Input
            ref={nameRef}
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            enterKeyHint="next"
            placeholder="Jane Doe"
            value={values.name}
            onChange={handleFieldChange}
            onBlur={handleFieldBlur}
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined}
            className={cn(fieldErrors.name && invalidClass)}
          />
          {fieldErrors.name && (
            <p id="contact-name-error" className="text-xs font-medium text-rose-400">
              {fieldErrors.name}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="contact-email">Email Address</Label>
          <Input
            ref={emailRef}
            id="contact-email"
            name="email"
            type="email"
            inputMode="email"
            required
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="next"
            placeholder="you@example.com"
            value={values.email}
            onChange={handleFieldChange}
            onBlur={handleFieldBlur}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
            className={cn(fieldErrors.email && invalidClass)}
          />
          {fieldErrors.email && (
            <p id="contact-email-error" className="text-xs font-medium text-rose-400">
              {fieldErrors.email}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="contact-subject">Subject (Optional)</Label>
        <Input
          ref={subjectRef}
          id="contact-subject"
          name="subject"
          type="text"
          enterKeyHint="next"
          placeholder="Project idea or role inquiry"
          value={values.subject}
          onChange={handleFieldChange}
          onBlur={handleFieldBlur}
          aria-invalid={Boolean(fieldErrors.subject)}
          aria-describedby={fieldErrors.subject ? 'contact-subject-error' : undefined}
          className={cn(fieldErrors.subject && invalidClass)}
        />
        {fieldErrors.subject && (
          <p id="contact-subject-error" className="text-xs font-medium text-rose-400">
            {fieldErrors.subject}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <Label htmlFor="contact-message">Message</Label>
          <span
            id="contact-message-counter"
            className="font-mono text-xs text-slate-400"
          >
            {values.message.length}/{CONTACT_LIMITS.MAX_MESSAGE_LENGTH}
          </span>
        </div>
        <Textarea
          ref={messageRef}
          id="contact-message"
          name="message"
          required
          rows={5}
          placeholder="Tell me about your project, timeline, or how I can help..."
          value={values.message}
          onChange={handleFieldChange}
          onBlur={handleFieldBlur}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={
            fieldErrors.message
              ? 'contact-message-error contact-message-counter'
              : 'contact-message-counter'
          }
          className={cn(fieldErrors.message && invalidClass)}
        />
        {fieldErrors.message && (
          <p id="contact-message-error" className="text-xs font-medium text-rose-400">
            {fieldErrors.message}
          </p>
        )}
      </div>

      {statusMessage && (
        <div
          role={statusMessage.type === 'error' ? 'alert' : 'status'}
          aria-live="polite"
          className={cn(
            'flex items-start gap-2.5 rounded-xl border p-3.5 text-sm',
            statusMessage.type === 'success'
              ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-200'
              : 'border-rose-400/40 bg-rose-500/10 text-rose-200',
          )}
        >
          {statusMessage.type === 'success' ? (
            <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-emerald-400" aria-hidden="true" />
          ) : (
            <AlertCircle size={17} className="mt-0.5 shrink-0 text-rose-400" aria-hidden="true" />
          )}
          <span>{statusMessage.text}</span>
        </div>
      )}

      <Button type="submit" size="lg" disabled={isSubmitting} className="w-full gap-2">
        {isSubmitting ? (
          <>
            <Loader2 size={16} className="animate-spin" aria-hidden="true" />
            <span>Sending Message...</span>
          </>
        ) : (
          <>
            <Send size={16} aria-hidden="true" />
            <span>Send Message</span>
          </>
        )}
      </Button>
    </form>
  );
}
