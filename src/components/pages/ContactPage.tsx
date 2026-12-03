import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  CreditCard,
  FileText,
  Handshake,
  Loader2,
  Mail,
  MessageCircle,
  Paperclip,
  PenLine,
  Plus,
  Reply,
  Send,
  Sparkles,
  Users,
  Video,
  Wrench,
  X,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import amigoMonogram from "@/assets/amigo-monogram.webp";
import { CONTACT_FAQS } from "@/data/faqs";
import { cn } from "@/utils/cn";
import { copyText } from "@/utils/copyText";
import { FinalCTA } from "../FinalCTA";
import { Eyebrow } from "../ui/Brand";
import { MagneticButton } from "../ui/MagneticButton";
import { Reveal, TextReveal } from "../ui/Reveal";

const SUPPORT_EMAIL = "support@amigohelp.ai";

/**
 * Where the form posts (Formspree, your own API, ...), set at build time. Without one, sending
 * opens the visitor's email app with the message already written, so nothing is silently lost.
 */
const ENDPOINT = (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined) ?? "";

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const TOPICS: { id: string; label: string; hint: string; Icon: LucideIcon }[] = [
  { id: "account", label: "Account & billing", hint: "Plan, payments, invoices", Icon: CreditCard },
  { id: "technical", label: "Technical issue", hint: "Install, overlay, audio", Icon: Wrench },
  { id: "interview", label: "Interview AI", hint: "Live answers, coding rounds", Icon: Video },
  { id: "resume", label: "Resume & jobs", hint: "Builder, matching, auto-apply", Icon: FileText },
  { id: "partnership", label: "Partnerships", hint: "Creators, teams, press", Icon: Handshake },
  { id: "other", label: "Something else", hint: "Feedback, feature ideas", Icon: MessageCircle },
];

const PLATFORMS = ["Zoom", "Microsoft Teams", "Google Meet", "Webex", "GoToMeeting", "HackerRank", "CodeSignal", "HackerEarth", "Other"];
const OPERATING_SYSTEMS = ["Windows", "macOS"];


const QUICK_ANSWERS = CONTACT_FAQS.filter((faq) => ["faq-refund", "faq-cancel", "faq-delete"].includes(faq.id));


// The same profiles the live site links to.
const SOCIALS = [
  {
    label: "YouTube",
    href: "https://www.youtube.com/@AmigoHelpAI",
    path: "M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8ZM9.5 15.6V8.4l6.3 3.6-6.3 3.6Z",
  },
  {
    label: "X",
    href: "https://x.com/AmigohelpAi",
    path: "M18.9 2H22l-7.4 8.5L23 22h-6.8l-5.3-6.9L4.8 22H1.7l7.9-9.1L1.3 2h7l4.8 6.3L18.9 2Zm-1.2 18h1.9L7.2 3.9H5.2L17.7 20Z",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/amigohelp-ai",
    path: "M20.4 2H3.6A1.6 1.6 0 0 0 2 3.6v16.8A1.6 1.6 0 0 0 3.6 22h16.8a1.6 1.6 0 0 0 1.6-1.6V3.6A1.6 1.6 0 0 0 20.4 2ZM8 19H5V9.5h3V19ZM6.5 8.2a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4ZM19 19h-3v-4.6c0-1.1 0-2.5-1.5-2.5S12.7 13 12.7 14.3V19h-3V9.5h2.9v1.3a3.2 3.2 0 0 1 2.9-1.6c3 0 3.6 2 3.6 4.6V19Z",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/amigohelpai/",
    path: "M12 2.2c3.2 0 3.6 0 4.8.1 3.2.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 4 2.4 7.2 2.3c1.2-.1 1.6-.1 4.8-.1ZM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4Zm5.2-9.6a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4Z",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/people/AmigoHelp-AI/61589806574690/",
    path: "M9.1 23.7v-8H6.6V12h2.5v-1.6c0-4.1 1.8-6 5.9-6 .4 0 1 0 1.5.1l1.1.2v3.3h-1.4c-.7 0-1.3.1-1.7.3-.3.2-.5.4-.7.6-.3.4-.4 1-.4 1.8V12h3.9l-.4 2.1-.3 1.6h-3.2v8.2C19.4 23.2 24 18.2 24 12c0-6.6-5.4-12-12-12S0 5.4 0 12c0 5.6 3.9 10.4 9.1 11.7Z",
  },
  {
    label: "WhatsApp",
    href: "https://www.whatsapp.com/channel/0029VbDAgPH84Om9usOJCS0J",
    path: "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.2-.6-.4Zm-5.4 7.4a9.9 9.9 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.7-.2-.4a9.9 9.9 0 1 1 8.3 4.7Zm8.4-18.3A11.8 11.8 0 0 0 .2 11.9c0 2.1.5 4.1 1.6 5.9L0 24l6.4-1.7a11.9 11.9 0 0 0 5.7 1.4c6.6 0 11.9-5.3 11.9-11.9 0-3.2-1.2-6.2-3.5-8.4Z",
  },
];

const CHANNELS: { title: string; text: string; action: string; href: string; Icon: LucideIcon }[] = [
  {
    title: "Email support",
    text: "Best for account, billing and anything private. Write from the address on your account.",
    action: SUPPORT_EMAIL,
    href: `mailto:${SUPPORT_EMAIL}`,
    Icon: Mail,
  },
  {
    title: "Help docs",
    text: "Setup guides, platform troubleshooting, billing and privacy, all in one place.",
    action: "Browse the docs",
    href: "/docs/",
    Icon: BookOpen,
  },
  {
    title: "Creators & partners",
    text: "Make careers content or run a team? Join the Creator program or earn through referrals.",
    action: "Explore the program",
    href: "/creators/",
    Icon: Sparkles,
  },
];

const STEPS: { title: string; text: string; Icon: LucideIcon }[] = [
  {
    title: "Tell us what's going on",
    text: "Pick a topic and add the details we need: the email on your account, what you tried and what happened.",
    Icon: PenLine,
  },
  {
    title: "It reaches the support inbox",
    text: `Every message goes to ${SUPPORT_EMAIL}, the same inbox behind our billing and account help.`,
    Icon: Send,
  },
  {
    title: "We reply by email",
    text: "You'll hear back at the address you gave us. For a purchase, include the date so we can find it quickly.",
    Icon: Reply,
  },
];

/* ------------------------------------------------------------------ */
/* Small pieces                                                        */
/* ------------------------------------------------------------------ */

const GRADIENT_BUTTON =
  "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-[linear-gradient(120deg,#6C2BD9,#A855F7_55%,#B78EFF)] bg-[length:180%_100%] bg-left font-semibold tracking-[-0.01em] text-white shadow-glow transition-[background-position,box-shadow] duration-500 hover:bg-right disabled:cursor-wait disabled:opacity-80";

function CopyButton({ value, label, tone = "solid", className }: { value: string; label?: string; tone?: "solid" | "subtle" | "onDark"; className?: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    if (!(await copyText(value))) return;
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={label ? undefined : copied ? "Copied" : `Copy ${value}`}
      className={cn(
        "inline-flex h-10 min-w-10 shrink-0 items-center justify-center gap-1.5 rounded-full px-3.5 text-[13px] font-semibold transition-colors",
        tone === "solid" && "bg-[#111318] text-white hover:bg-amigo-purple dark:bg-white/10",
        tone === "subtle" && "bg-amigo-purple/10 text-amigo-purple hover:bg-amigo-purple/15",
        tone === "onDark" && "bg-white/10 text-white/80 hover:bg-white/20",
        className
      )}
    >
      {copied ? <Check size={14} /> : <Copy size={14} />}
      {label && <span>{copied ? "Copied" : label}</span>}
      <span role="status" className="sr-only">
        {copied ? "Copied to clipboard" : ""}
      </span>
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Form                                                                */
/* ------------------------------------------------------------------ */

type Values = { name: string; email: string; topic: string; platform: string; os: string; orderId: string; message: string };
type Errors = Partial<Record<keyof Values | "attachment", string>>;

const EMPTY: Values = { name: "", email: "", topic: "", platform: "", os: "", orderId: "", message: "" };
const MAX_MESSAGE = 2000;
const MAX_FILE_BYTES = 10 * 1024 * 1024;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values: Values, file: File | null): Errors {
  const errors: Errors = {};
  if (values.name.trim().length < 2) errors.name = "Please tell us your name.";
  if (!values.email.trim()) errors.email = "Please enter the email on your account.";
  else if (!EMAIL_RE.test(values.email.trim())) errors.email = "That email address doesn't look right.";
  if (!values.topic) errors.topic = "Pick a topic so your message reaches the right person.";
  if (values.message.trim().length < 20) errors.message = "Please add a little more detail (at least 20 characters).";
  if (file && file.size > MAX_FILE_BYTES) errors.attachment = "Attachments must be 10 MB or smaller.";
  return errors;
}

/** The message as plain text, for the email app or the clipboard. */
function compose(values: Values) {
  const topic = TOPICS.find((t) => t.id === values.topic)?.label ?? "";
  const details = [
    `Name: ${values.name.trim()}`,
    `Account email: ${values.email.trim()}`,
    `Topic: ${topic}`,
    values.platform && `Platform: ${values.platform}`,
    values.os && `Operating system: ${values.os}`,
    values.orderId.trim() && `Invoice or order: ${values.orderId.trim()}`,
  ].filter(Boolean);
  return { subject: `${topic}: message from ${values.name.trim()}`, body: `${values.message.trim()}\n\n---\n${details.join("\n")}` };
}

function ContactForm() {
  const [values, setValues] = useState<Values>(EMPTY);
  const [file, setFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "drafted" | "error">("idle");
  const [dragging, setDragging] = useState(false);

  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const topicRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const update = <K extends keyof Values>(field: K, value: Values[K]) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => (current[field] ? { ...current, [field]: undefined } : current));
  };
  const blur = (field: keyof Values) => setErrors((current) => ({ ...current, [field]: validate(values, file)[field] }));

  const pickFile = (next: File | undefined) => {
    if (!next) return;
    setFile(next);
    setErrors((current) => ({ ...current, attachment: next.size > MAX_FILE_BYTES ? "Attachments must be 10 MB or smaller." : undefined }));
  };
  const removeFile = () => {
    setFile(null);
    setErrors((current) => ({ ...current, attachment: undefined }));
    if (fileRef.current) fileRef.current.value = "";
  };

  const topicKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const step = ({ ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 } as Record<string, number>)[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (index + step + TOPICS.length) % TOPICS.length;
    update("topic", TOPICS[next].id);
    topicRefs.current[next]?.focus();
  };

  const finish = (next: "sent" | "drafted") => {
    setStatus(next);
    requestAnimationFrame(() => doneRef.current?.focus());
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate(values, file);
    setErrors(found);
    if (Object.values(found).some(Boolean)) {
      requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }
    // Only bots fill the hidden field.
    if ((formRef.current?.elements.namedItem("company_site") as HTMLInputElement | null)?.value) return;

    const { subject, body } = compose(values);
    if (!ENDPOINT) {
      window.location.href = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      finish("drafted");
      return;
    }

    setStatus("sending");
    const data = new FormData();
    for (const [key, value] of Object.entries(values)) data.append(key, value.trim());
    data.append("_subject", subject);
    if (file) data.append("attachment", file);
    try {
      const response = await fetch(ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!response.ok) throw new Error(String(response.status));
      finish("sent");
    } catch {
      setStatus("error");
    }
  };

  const reset = () => {
    setValues(EMPTY);
    removeFile();
    setErrors({});
    setStatus("idle");
  };

  if (status === "sent" || status === "drafted") {
    const firstName = values.name.trim().split(" ")[0];
    return (
      <div ref={doneRef} tabIndex={-1} className="py-6 text-center outline-none">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[linear-gradient(120deg,#6C2BD9,#A855F7_55%,#B78EFF)] text-white shadow-glow">
          {status === "sent" ? <Check size={32} strokeWidth={3} /> : <Mail size={28} />}
        </div>
        <h2 className="headline mt-6 text-[2rem] text-amigo-dark sm:text-[2.4rem]">{status === "sent" ? "Message sent." : "Almost there."}</h2>
        {status === "sent" ? (
          <p className="mx-auto mt-3 max-w-[380px] text-[15.5px] leading-relaxed text-amigo-dark/60">
            Thanks, {firstName}. We'll reply to <span className="font-semibold text-amigo-dark">{values.email.trim()}</span>.
          </p>
        ) : (
          <>
            <p className="mx-auto mt-3 max-w-[400px] text-[15.5px] leading-relaxed text-amigo-dark/60">
              Thanks, {firstName}. Your email app should now be open with the message written for you. Press send there to reach us.
            </p>
            <div className="mx-auto mt-6 max-w-[400px] rounded-2xl border border-amigo-border bg-amigo-pale/50 p-4 text-left">
              <p className="text-[14px] font-semibold text-amigo-dark">Nothing opened?</p>
              <p className="mt-1 text-[13.5px] leading-relaxed text-amigo-dark/60">
                Copy your message and send it to <span className="font-semibold text-amigo-dark">{SUPPORT_EMAIL}</span> from any email account.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <CopyButton value={compose(values).body} label="Copy message" tone="subtle" />
                <CopyButton value={SUPPORT_EMAIL} label="Copy address" tone="subtle" />
              </div>
            </div>
          </>
        )}
        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={reset}
            className="inline-flex h-12 items-center rounded-full border border-amigo-border px-6 text-[15px] font-semibold text-amigo-dark transition-colors hover:border-amigo-purple hover:text-amigo-purple"
          >
            Write another message
          </button>
          <MagneticButton variant="gradient" href="/signup/">
            Try Amigo free
          </MagneticButton>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="flex items-center gap-3.5">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-amigo-pale">
          <img src={amigoMonogram} alt="" width={24} height={32} className="h-8 w-auto" />
        </span>
        <div>
          <h2 className="text-[20px] font-bold tracking-[-0.02em] text-amigo-dark sm:text-[22px]">Send us a message</h2>
          <p className="mt-0.5 text-[13.5px] text-amigo-dark/60">It goes straight to {SUPPORT_EMAIL}</p>
        </div>
      </div>

      <form ref={formRef} onSubmit={submit} noValidate className="mt-6 space-y-5">
        <div className="hidden" aria-hidden>
          <label htmlFor="company-site">Company site</label>
          <input id="company-site" name="company_site" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Labelled label="Full name" htmlFor="contact-name" error={errors.name} required>
            <input
              id="contact-name"
              type="text"
              autoComplete="name"
              placeholder="Alex Morgan"
              className="input"
              value={values.name}
              onChange={(e) => update("name", e.target.value)}
              onBlur={() => blur("name")}
              aria-required="true"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
            />
          </Labelled>
          <Labelled label="Email address" htmlFor="contact-email" error={errors.email} required>
            <input
              id="contact-email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              className="input"
              value={values.email}
              onChange={(e) => update("email", e.target.value)}
              onBlur={() => blur("email")}
              aria-required="true"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "contact-email-error" : undefined}
            />
          </Labelled>
        </div>

        <fieldset>
          <legend id="topic-label" className="text-sm font-medium text-amigo-dark">
            What can we help with? <span className="text-red-600 dark:text-red-400" aria-hidden>*</span>
          </legend>
          <div role="radiogroup" aria-labelledby="topic-label" aria-describedby={errors.topic ? "topic-error" : undefined} className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {TOPICS.map(({ id, label, hint, Icon }, index) => {
              const checked = values.topic === id;
              return (
                <button
                  key={id}
                  ref={(el) => {
                    topicRefs.current[index] = el;
                  }}
                  type="button"
                  role="radio"
                  aria-checked={checked}
                  aria-invalid={index === 0 && Boolean(errors.topic) ? true : undefined}
                  tabIndex={checked || (!values.topic && index === 0) ? 0 : -1}
                  onClick={() => update("topic", id)}
                  onKeyDown={(e) => topicKey(e, index)}
                  className={cn(
                    "flex w-full items-center gap-2.5 rounded-[14px] border px-3 py-2.5 text-left text-[14px] font-semibold transition-[border-color,background-color,box-shadow]",
                    checked
                      ? "border-amigo-purple bg-amigo-purple/[0.08] text-amigo-dark shadow-[0_0_0_3px_rgba(108,43,217,0.1)]"
                      : "border-amigo-border bg-[var(--c-card)] text-amigo-dark/80 hover:border-amigo-purple/45 hover:text-amigo-dark"
                  )}
                >
                  <span className={cn("grid h-8 w-8 shrink-0 place-items-center rounded-lg transition-colors", checked ? "bg-amigo-purple text-white" : "bg-amigo-purple/10 text-amigo-purple")}>
                    <Icon size={16} />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate">{label}</span>
                    <span className="block truncate text-xs font-normal text-amigo-dark/60">{hint}</span>
                  </span>
                </button>
              );
            })}
          </div>
          {errors.topic && <ErrorText id="topic-error">{errors.topic}</ErrorText>}
        </fieldset>

        {values.topic === "technical" && (
          <div className="grid grid-cols-1 gap-4 rounded-2xl border border-amigo-border bg-amigo-pale/50 p-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-platform" className="block text-sm font-medium text-amigo-dark">
                Platform <span className="font-normal text-amigo-dark/55">(optional)</span>
              </label>
              <select id="contact-platform" className="input mt-1.5" value={values.platform} onChange={(e) => update("platform", e.target.value)}>
                <option value="">Select a platform</option>
                {PLATFORMS.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <span id="os-label" className="block text-sm font-medium text-amigo-dark">
                Operating system <span className="font-normal text-amigo-dark/55">(optional)</span>
              </span>
              <div role="radiogroup" aria-labelledby="os-label" className="mt-1.5 grid grid-cols-2 gap-2">
                {OPERATING_SYSTEMS.map((os) => (
                  <button
                    key={os}
                    type="button"
                    role="radio"
                    aria-checked={values.os === os}
                    onClick={() => update("os", values.os === os ? "" : os)}
                    className={cn(
                      "h-12 rounded-xl border text-[14px] font-semibold transition-colors",
                      values.os === os ? "border-amigo-purple bg-amigo-purple/10 text-amigo-dark" : "border-amigo-border bg-[var(--c-card)] text-amigo-dark/70 hover:border-amigo-purple/40"
                    )}
                  >
                    {os}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {values.topic === "account" && (
          <div className="rounded-2xl border border-amigo-border bg-amigo-pale/50 p-4">
            <label htmlFor="contact-order" className="block text-sm font-medium text-amigo-dark">
              Invoice or order ID <span className="font-normal text-amigo-dark/55">(optional)</span>
            </label>
            <input
              id="contact-order"
              type="text"
              placeholder="Or the date of the purchase"
              className="input mt-1.5"
              value={values.orderId}
              onChange={(e) => update("orderId", e.target.value)}
            />
          </div>
        )}

        <div>
          <div className="flex items-baseline justify-between gap-3">
            <label htmlFor="contact-message" className="block text-sm font-medium text-amigo-dark">
              Message <span className="text-red-600 dark:text-red-400" aria-hidden>*</span>
            </label>
            <span className={cn("text-xs tabular-nums", values.message.length > MAX_MESSAGE - 200 ? "text-orange-700 dark:text-orange-400" : "text-amigo-dark/55")}>
              {values.message.length}/{MAX_MESSAGE}
            </span>
          </div>
          <textarea
            id="contact-message"
            rows={5}
            maxLength={MAX_MESSAGE}
            placeholder="Tell us what you were trying to do, and what happened instead…"
            className="input mt-1.5 h-auto min-h-[132px] resize-y py-3"
            value={values.message}
            onChange={(e) => update("message", e.target.value)}
            onBlur={() => blur("message")}
            aria-required="true"
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
          />
          {errors.message && <ErrorText id="contact-message-error">{errors.message}</ErrorText>}
        </div>

        {/* An email link can't carry a file, so screenshots are only offered when a form backend is connected. */}
        {ENDPOINT ? (
          <div>
            <input
              ref={fileRef}
              id="contact-attachment"
              type="file"
              accept="image/*,.pdf"
              className="peer sr-only"
              onChange={(e) => pickFile(e.target.files?.[0])}
              aria-describedby={errors.attachment ? "contact-attachment-error" : undefined}
            />
            {file ? (
              <div className="flex items-center gap-3 rounded-2xl border border-amigo-border bg-amigo-pale/50 px-4 py-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-amigo-purple/10 text-amigo-purple">
                  <FileText size={16} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[14px] font-semibold text-amigo-dark">{file.name}</span>
                  <span className="block text-xs text-amigo-dark/60">{Math.max(1, Math.round(file.size / 1024))} KB</span>
                </span>
                <button type="button" onClick={removeFile} aria-label="Remove attachment" className="grid h-9 w-9 place-items-center rounded-full text-amigo-dark/50 transition-colors hover:bg-red-500/10 hover:text-red-600">
                  <X size={16} />
                </button>
              </div>
            ) : (
              <label
                htmlFor="contact-attachment"
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragging(false);
                  pickFile(e.dataTransfer.files?.[0]);
                }}
                className={cn(
                  "flex cursor-pointer items-center gap-3 rounded-2xl border border-dashed px-4 py-3.5 transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-amigo-purple",
                  dragging ? "border-amigo-purple bg-amigo-purple/5" : "border-amigo-border hover:border-amigo-purple/40 hover:bg-amigo-pale/40"
                )}
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-amigo-pale text-amigo-purple">
                  <Paperclip size={16} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[14px] font-semibold text-amigo-dark">
                    Attach a screenshot <span className="font-normal text-amigo-dark/55">(optional)</span>
                  </span>
                  <span className="block text-xs text-amigo-dark/60">PNG, JPG or PDF · up to 10 MB · or drop it here</span>
                </span>
              </label>
            )}
            {errors.attachment && <ErrorText id="contact-attachment-error">{errors.attachment}</ErrorText>}
          </div>
        ) : (
          <p className="flex items-start gap-2 text-[13px] leading-relaxed text-amigo-dark/60">
            <Paperclip size={14} className="mt-0.5 shrink-0 text-amigo-purple" />
            This opens your email app with your message ready to send. Add a screenshot there if it helps.
          </p>
        )}

        {status === "error" && (
          <div role="alert" className="flex items-start gap-2.5 rounded-2xl border border-red-500/25 bg-red-500/10 px-4 py-3 text-[14px] leading-relaxed text-red-700 dark:text-red-300">
            <AlertCircle size={16} className="mt-0.5 shrink-0" />
            <span>
              We couldn't send your message just now. Please email us at{" "}
              <a href={`mailto:${SUPPORT_EMAIL}`} className="font-semibold underline underline-offset-2">
                {SUPPORT_EMAIL}
              </a>
              .
            </span>
          </div>
        )}

        <button type="submit" disabled={status === "sending"} className={cn(GRADIENT_BUTTON, "h-14 w-full px-8 text-[16px]")}>
          <span aria-hidden className="pointer-events-none absolute inset-0 -translate-x-full bg-[linear-gradient(110deg,transparent_30%,rgba(255,255,255,0.18)_50%,transparent_70%)] transition-transform duration-700 ease-out group-hover:translate-x-full" />
          <span className="relative z-10 inline-flex items-center gap-2">
            {status === "sending" ? (
              <>
                <Loader2 size={16} className="animate-spin" /> Sending…
              </>
            ) : (
              <>
                {ENDPOINT ? "Send message" : "Write my email"}
                <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-0.5" />
              </>
            )}
          </span>
        </button>

        <p className="text-center text-xs leading-relaxed text-amigo-dark/60">
          By writing to us, you agree to our{" "}
          <a href="/docs/privacy-policy/" className="font-medium text-amigo-dark/75 underline underline-offset-2 hover:text-amigo-purple">
            Privacy Policy
          </a>
          . Please don't include interview recordings or transcripts.
        </p>
      </form>
    </>
  );
}

function Labelled({ label, htmlFor, error, required, children }: { label: string; htmlFor: string; error?: string; required?: boolean; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="block text-sm font-medium text-amigo-dark">
        {label} {required && <span className="text-red-600 dark:text-red-400" aria-hidden>*</span>}
      </label>
      <div className="mt-1.5">{children}</div>
      {error && <ErrorText id={`${htmlFor}-error`}>{error}</ErrorText>}
    </div>
  );
}

function ErrorText({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} className="mt-1.5 flex items-center gap-1.5 text-[13px] font-medium text-red-600 dark:text-red-400">
      <AlertCircle size={14} className="shrink-0" />
      {children}
    </p>
  );
}

/* ------------------------------------------------------------------ */
/* Sections                                                            */
/* ------------------------------------------------------------------ */

function Hero() {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,var(--color-amigo-surface)_0%,var(--color-amigo-mist)_100%)]">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(720px_at_62%_38%,rgba(183,142,255,0.42),rgba(183,142,255,0)_64%)] dark:opacity-60" />
      <div aria-hidden className="grid-lines pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_60%_40%,black_20%,transparent_70%)]" />
      <div aria-hidden className="pointer-events-none absolute -left-40 top-1/3 h-[420px] w-[420px] rounded-full bg-amigo-light/25 blur-[120px]" />

      <div className="container-x relative grid grid-cols-1 items-start gap-10 pb-20 pt-28 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14 lg:pb-28 lg:pt-44">
        {/* `contents` on phones lets the email card and quick answers drop below the form. */}
        <div className="contents lg:col-start-1 lg:row-start-1 lg:block">
          <div className="order-1">
            <Eyebrow>Contact</Eyebrow>
            <h1 className="headline mt-5 text-[clamp(2.75rem,5.4vw,5rem)] text-amigo-dark">
              Need a hand? <span className="text-gradient block pr-2">Talk to us.</span>
            </h1>
            <p className="mt-6 max-w-[500px] text-[17px] leading-relaxed text-amigo-dark/65 sm:text-[19px]">
              Questions about your plan, a technical hiccup, or an idea for Amigo? Send us a note and we'll help you sort it out.
            </p>
          </div>

          <div className="order-3 lg:mt-12">
            <div className="glass flex w-full max-w-[460px] items-center gap-3.5 rounded-2xl p-3 pl-4 pr-2.5 shadow-card min-[400px]:pl-3">
              {/* Decorative: hidden on the narrowest phones so the whole address fits. */}
              <span className="hidden h-12 w-12 shrink-0 place-items-center rounded-xl bg-amigo-pale text-amigo-purple min-[400px]:grid">
                <Mail size={20} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-amigo-dark/55">Email us directly</p>
                <a href={`mailto:${SUPPORT_EMAIL}`} className="block truncate py-0.5 text-[14px] font-semibold text-amigo-dark transition-colors hover:text-amigo-purple min-[400px]:text-[15px]">
                  {SUPPORT_EMAIL}
                </a>
              </div>
              <CopyButton value={SUPPORT_EMAIL} label="Copy" />
            </div>
            <p className="mt-3 max-w-[460px] text-[13px] text-amigo-dark/60">Prefer your own email app? It reaches the same team.</p>

            <div className="mt-9 max-w-[460px]">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-amigo-dark/55">Quick answers</p>
              <ul className="mt-2 border-t border-amigo-dark/10">
                {QUICK_ANSWERS.map((faq) => (
                  <li key={faq.id} className="border-b border-amigo-dark/10">
                    <a href={`#${faq.id}`} className="group flex items-center justify-between gap-3 py-3 text-[14.5px] font-medium text-amigo-dark/75 transition-colors hover:text-amigo-purple">
                      {faq.q}
                      <ArrowRight size={16} className="shrink-0 text-amigo-dark/30 transition-all group-hover:translate-x-0.5 group-hover:text-amigo-purple" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div id="contact-form" className="relative order-2 scroll-mt-28 lg:col-start-2 lg:row-start-1">
          <img
            src={amigoMonogram}
            alt=""
            width={84}
            height={112}
            draggable={false}
            className="pointer-events-none absolute -top-[76px] right-10 z-0 hidden h-[112px] w-auto animate-float lg:block"
          />
          <div className="relative z-10 rounded-[28px] bg-[var(--c-card)] p-6 shadow-[0_50px_120px_-30px_rgba(108,43,217,0.4)] sm:p-8">
            <div aria-hidden className="gradient-ring" />
            <div aria-hidden className="pointer-events-none absolute right-6 top-6 h-32 w-32 rounded-full bg-amigo-purple/15 blur-3xl" />
            <div className="relative">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const DARK_CARD =
  "group relative flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-amigo-light/50 hover:bg-white/[0.05]";
const DARK_ICON =
  "grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-amigo-light transition-colors duration-300 group-hover:bg-amigo-purple group-hover:text-white";

function Channels() {
  return (
    <section className="relative overflow-hidden bg-[#111318] py-24 text-white lg:py-32">
      <div aria-hidden className="pointer-events-none absolute -right-24 top-24 h-[360px] w-[360px] rounded-full bg-amigo-purple/30 blur-[110px]" />
      <div aria-hidden className="pointer-events-none absolute -left-24 bottom-0 h-[300px] w-[300px] rounded-full bg-amigo-vivid/20 blur-[120px]" />

      <div className="container-x relative">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[600px]">
            <Eyebrow tone="light">Channels</Eyebrow>
            <TextReveal
              className="headline mt-5 text-[clamp(2.4rem,4.8vw,4.25rem)] text-white"
              lines={["Other ways to", <span key="g" className="text-gradient-light pr-2">reach us.</span>]}
            />
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-[400px] text-[17px] leading-relaxed text-white/60">Docs for the quick answers, email for everything else.</p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CHANNELS.map(({ title, text, action, href, Icon }, i) => (
            <Reveal key={title} delay={i * 0.08} className="h-full">
              <article className={DARK_CARD}>
                <div className="flex items-start justify-between gap-3">
                  <span className={DARK_ICON}>
                    <Icon size={22} />
                  </span>
                  {href.startsWith("mailto:") && <CopyButton value={SUPPORT_EMAIL} tone="onDark" />}
                </div>
                <h3 className="mt-6 text-[19px] font-bold tracking-[-0.01em] text-white">{title}</h3>
                <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-white/60">{text}</p>
                <a href={href} className="mt-6 inline-flex min-h-10 items-center gap-1.5 text-[14px] font-semibold text-amigo-light transition-colors hover:text-white">
                  <span className="truncate">{action}</span>
                  <ArrowUpRight size={16} className="shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </article>
            </Reveal>
          ))}

          <Reveal delay={0.24} className="h-full">
            <article className={DARK_CARD}>
              <span className={DARK_ICON}>
                <Users size={22} />
              </span>
              <h3 className="mt-6 text-[19px] font-bold tracking-[-0.01em] text-white">Community</h3>
              <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-white/60">Product updates, interview tips and announcements, wherever you already scroll.</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {SOCIALS.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Amigo on ${s.label}`}
                      className="grid h-10 w-10 place-items-center rounded-full bg-white/5 text-white/70 ring-1 ring-white/10 transition-colors hover:bg-amigo-purple hover:text-white"
                    >
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden>
                        <path d={s.path} />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="relative overflow-hidden bg-[var(--c-card)] py-24 lg:py-32">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-amigo-light/15 blur-[150px]" />
      <div className="container-x relative">
        <div className="mx-auto flex max-w-[680px] flex-col items-center text-center">
          <Eyebrow>What happens next</Eyebrow>
          <TextReveal
            className="headline mt-5 text-[clamp(2.4rem,4.8vw,4.25rem)] text-amigo-dark"
            lines={["What happens after", <span key="g" className="text-gradient pr-2">you hit send.</span>]}
          />
        </div>

        <ol className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {STEPS.map(({ title, text, Icon }, i) => (
            <li key={title} className="h-full">
              <Reveal delay={i * 0.09} className="h-full">
                <article className="group flex h-full flex-col rounded-3xl border border-amigo-border bg-[var(--c-card)] p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-amigo-light/60 hover:shadow-glow">
                  <div className="flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-amigo-pale text-amigo-purple transition-colors duration-300 group-hover:bg-amigo-purple group-hover:text-white">
                      <Icon size={22} />
                    </span>
                    <span aria-hidden className="text-[44px] font-extrabold leading-none tracking-[-0.04em] text-amigo-purple/15">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-7 text-[20px] font-bold tracking-[-0.02em] text-amigo-dark">{title}</h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-amigo-dark/65">{text}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Faq() {
  // <details> keeps every answer in the HTML; a link to #faq-... opens that one.
  useEffect(() => {
    const openFromHash = () => {
      const item = window.location.hash ? document.getElementById(window.location.hash.slice(1)) : null;
      if (!(item instanceof HTMLDetailsElement) || item.getAttribute("name") !== "contact-faq") return;
      item.open = true;
      item.scrollIntoView({ block: "start", behavior: "smooth" });
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  return (
    <section className="relative overflow-hidden bg-amigo-surface py-24 lg:py-32">
      <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Eyebrow>FAQ</Eyebrow>
          <TextReveal
            className="headline mt-5 text-[clamp(2.5rem,4.4vw,4rem)] text-amigo-dark"
            lines={["Questions?", <span key="g" className="text-gradient pr-2">We've got you.</span>]}
          />
          <p className="mt-6 max-w-[380px] text-[17px] leading-relaxed text-amigo-dark/60">
            Can't find what you're looking for? Say hi at{" "}
            <a href={`mailto:${SUPPORT_EMAIL}`} className="inline-block py-0.5 font-semibold text-amigo-purple underline-offset-4 hover:underline">
              {SUPPORT_EMAIL}
            </a>
            .
          </p>
          <a href="/docs/" className="mt-4 inline-flex min-h-10 items-center gap-1.5 text-[14px] font-semibold text-amigo-purple transition-colors hover:text-amigo-dark">
            Browse the full docs <ArrowRight size={15} />
          </a>
        </div>

        <div className="border-t border-amigo-dark/10">
          {CONTACT_FAQS.map((faq, i) => (
            <details key={faq.id} id={faq.id} name="contact-faq" open={i === 0} className="group scroll-mt-28 border-b border-amigo-dark/10">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left sm:py-7 [&::-webkit-details-marker]:hidden">
                <h3 className="text-[20px] font-bold tracking-[-0.02em] text-amigo-dark transition-colors duration-300 group-open:text-amigo-purple group-hover:text-amigo-purple sm:text-[24px]">
                  {faq.q}
                </h3>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-amigo-dark/5 text-amigo-dark transition duration-300 group-open:rotate-45 group-open:bg-amigo-purple group-open:text-white">
                  <Plus size={18} />
                </span>
              </summary>
              <p className="max-w-[640px] pb-7 pr-4 text-[16px] leading-relaxed text-amigo-dark/65 sm:pr-12">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactPage() {
  return (
    <>
      <Hero />
      <Channels />
      <Process />
      <Faq />
      <FinalCTA />
    </>
  );
}
