"use client";

import { useActionState, useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { sendContactMessage } from "@/lib/actions/contact";
import { AnimatedText } from "@/components/ui/AnimatedText";
import type { SectionTheme } from "@/lib/types";
import { formatPhone, phoneHref, whatsappHref } from "@/lib/phone";
import { WhatsAppIcon } from "@/components/contact/WhatsAppIcon";
import { trackLead } from "@/lib/analytics";

const FIELDS: Array<{
  name: string;
  type: string;
  label: string;
  placeholder: string;
  autoComplete: string;
  maxLength: number;
  isTextarea?: boolean;
}> = [
  {
    name: "name",
    type: "text",
    label: "Nome",
    placeholder: "Come ti chiami?",
    autoComplete: "name",
    maxLength: 100,
  },
  {
    name: "email",
    type: "email",
    label: "Email",
    placeholder: "La tua email, per risponderti",
    autoComplete: "email",
    maxLength: 254,
  },
  {
    name: "message",
    type: "text",
    label: "Il progetto",
    placeholder: "Raccontami cosa ti serve, anche solo un'idea",
    autoComplete: "off",
    maxLength: 5000,
    isTextarea: true,
  },
];

/** Messaggio d'errore del campo, o null se va bene. */
function fieldError(el: HTMLInputElement | HTMLTextAreaElement): string | null {
  const value = el.value.trim();
  if (el.name === "name") return value ? null : "Scrivi il tuo nome.";
  if (el.name === "email") {
    if (!value) return "Scrivi la tua email: mi serve per risponderti.";
    return el.validity.typeMismatch || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
      ? "Questa email non sembra completa, per esempio nome@dominio.it."
      : null;
  }
  if (el.name === "message") {
    if (!value) return "Raccontami in due righe cosa ti serve.";
    return value.length < 10 ? "Scrivi almeno 10 caratteri." : null;
  }
  return null;
}

const fieldClasses =
  "w-full border-0 border-b-2 border-border-strong bg-transparent px-0 py-3 text-lg text-foreground placeholder:text-foreground-muted transition-colors focus-visible:border-foreground focus-visible:outline-none";

/**
 * Sezione finale: "Parliamo." gigante, contatti diretti (WhatsApp in primo
 * piano) e modulo con etichette sempre visibili. L'invio, l'anti-spam e il
 * conteggio dei contatti in Analytics sono quelli di sempre.
 */
export function ContactForm({
  theme = "accent",
  eyebrow,
  title,
  text,
  contactEmail,
  contactPhone,
  headingLevel = "h2",
  className = "py-24 sm:py-32",
  defaultMessage,
}: {
  /** Testo già scritto nel messaggio (es. pacchetto scelto in /pacchetti). */
  defaultMessage?: string;
  /** "h1" nella pagina /contatti, dove il titolo è quello della pagina. */
  headingLevel?: "h1" | "h2";
  className?: string;
  theme?: SectionTheme;
  eyebrow: string;
  title: string;
  text: string;
  contactEmail?: string;
  contactPhone?: string;
}) {
  const [state, formAction, pending] = useActionState(sendContactMessage, {
    error: null,
  });
  // Ora di comparsa del modulo, per riconoscere gli invii dei bot (vedi
  // sendContactMessage). Scritta nel campo nascosto dopo il caricamento.
  const startedRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (startedRef.current) startedRef.current.value = String(Date.now());
  }, []);

  useEffect(() => {
    if (state.success) trackLead("form");
  }, [state.success]);

  // Errori per campo, scritti sotto al campo (non solo il fumetto del
  // browser): si controllano all'invio e spariscono mentre si corregge.
  const [errors, setErrors] = useState<Record<string, string>>({});

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    const next: Record<string, string> = {};
    let first: HTMLElement | null = null;
    for (const field of FIELDS) {
      const el = e.currentTarget.elements.namedItem(field.name) as HTMLInputElement | null;
      const msg = el ? fieldError(el) : null;
      if (el && msg) {
        next[field.name] = msg;
        first ??= el;
      }
    }
    setErrors(next);
    if (first) {
      e.preventDefault();
      first.focus();
    }
  }

  function onFieldInput(e: FormEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const el = e.currentTarget;
    if (!errors[el.name]) return;
    const msg = fieldError(el);
    setErrors((prev) => {
      const next = { ...prev };
      if (msg) next[el.name] = msg;
      else delete next[el.name];
      return next;
    });
  }

  const Heading = headingLevel;
  return (
    <section
      id="contatti"
      className={`theme-${theme} relative overflow-hidden container-px ${className}`}
    >
      {/* Forme decorative nell'angolo, che respirano lentamente. */}
      {/* Stanno nell'angolo in alto, lontano dal modulo. */}
      <span aria-hidden="true" className="shape-float-slow pointer-events-none absolute -top-28 -right-28 hidden size-56 rounded-full border-2 border-foreground lg:block" />
      <span aria-hidden="true" className="shape-float pointer-events-none absolute top-14 right-48 hidden size-12 bg-foreground lg:block" />

      <div className="relative grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-6">
        <div className="flex flex-col gap-8 lg:col-span-6">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase">{eyebrow}</p>
          <Heading className="font-display text-[clamp(3.5rem,9vw,8.5rem)] leading-[0.85] font-extrabold tracking-[-0.055em]">
            <AnimatedText text={title} />
          </Heading>
          <p className="max-w-md text-xl leading-relaxed">{text}</p>

          {contactPhone || contactEmail ? (
            <div className="flex flex-col gap-4">
              {contactPhone ? (
                <Button
                  href={whatsappHref(contactPhone)}
                  size="lg"
                  arrow
                  className="w-full justify-between sm:w-max"
                >
                  <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
                  Scrivimi su WhatsApp
                </Button>
              ) : null}
              <div className="flex flex-col gap-1 text-base">
                {contactEmail ? (
                  <a href={`mailto:${contactEmail}`} data-cursor="link" className="link-draw w-max font-medium">
                    {contactEmail}
                  </a>
                ) : null}
                {contactPhone ? (
                  <a href={phoneHref(contactPhone)} data-cursor="link" className="link-draw w-max font-medium">
                    {formatPhone(contactPhone)}
                  </a>
                ) : null}
              </div>
            </div>
          ) : null}
        </div>

        <div className="lg:col-span-5 lg:col-start-8 lg:self-end">
          {state.success ? (
            <div role="status" className="flex flex-col gap-3 border-2 border-foreground p-8">
              <p className="font-display text-3xl font-bold tracking-[-0.03em]">Ricevuto, grazie.</p>
              <p className="text-lg">Ti rispondo il prima possibile, di solito in giornata.</p>
            </div>
          ) : (
            <form action={formAction} onSubmit={onSubmit} noValidate className="flex flex-col gap-7">
              <p className="-mb-2 text-sm text-foreground-muted">Tutti i campi sono obbligatori.</p>
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="absolute h-0 w-0 opacity-0"
                style={{ pointerEvents: "none" }}
              />
              <input ref={startedRef} type="hidden" name="started_at" defaultValue="" />
              {FIELDS.map((field) => {
                const error = errors[field.name];
                const a11y = {
                  "aria-invalid": error ? true : undefined,
                  "aria-describedby": error ? `${field.name}-error` : undefined,
                };
                return (
                  <div key={field.name} className="flex flex-col gap-1">
                    <label htmlFor={field.name} className="text-xs font-semibold tracking-[0.12em] uppercase">
                      {field.label}
                    </label>
                    {field.isTextarea ? (
                      <textarea
                        id={field.name}
                        name={field.name}
                        rows={3}
                        required
                        minLength={10}
                        maxLength={field.maxLength}
                        defaultValue={defaultMessage}
                        onInput={onFieldInput}
                        className={`${fieldClasses} resize-y ${error ? "border-foreground" : ""}`}
                        placeholder={field.placeholder}
                        {...a11y}
                      />
                    ) : (
                      <input
                        id={field.name}
                        name={field.name}
                        type={field.type}
                        autoComplete={field.autoComplete}
                        required
                        maxLength={field.maxLength}
                        onInput={onFieldInput}
                        className={`${fieldClasses} ${error ? "border-foreground" : ""}`}
                        placeholder={field.placeholder}
                        {...a11y}
                      />
                    )}
                    {error ? (
                      <p id={`${field.name}-error`} className="mt-1 flex items-start gap-2 text-sm font-medium">
                        <span aria-hidden="true" className="mt-[0.45em] size-1.5 shrink-0 bg-current" />
                        {error}
                      </p>
                    ) : null}
                  </div>
                );
              })}

              <p role="alert" className="border-l-2 border-foreground pl-3 text-sm font-medium empty:hidden">
                {state.error}
              </p>

              <p className="text-sm">
                Uso questi dati solo per risponderti. Dettagli nella{" "}
                <Link href="/privacy-policy" data-cursor="link" className="link-draw font-medium">
                  Privacy Policy
                </Link>
                .
              </p>

              <Button type="submit" size="lg" arrow disabled={pending} className="w-full justify-between sm:w-max">
                {pending ? "Invio in corso..." : "Invia il messaggio"}
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
