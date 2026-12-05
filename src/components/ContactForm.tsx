"use client";

import Link from "next/link";
import { useActionState, useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight, Check, CheckCircle2, MessageSquare, Sparkles } from "lucide-react";
import { submitContact } from "@/app/contact/actions";
import { SubmitButton } from "@/components/admin/SubmitButton";

const interests = [
  "3D rendering",
  "Working drawings",
  "BOQ & estimation",
  "Walkthrough & 360",
  "Website development",
  "Software & support",
];
function interestFor(subject: string) {
  const text = subject.toLowerCase();
  if (/website|portfolio/.test(text)) return interests[4];
  if (/walkthrough|360|animation/.test(text)) return interests[3];
  if (/boq|estimat|quantity/.test(text)) return interests[2];
  if (/drawing|elevation|layout plan/.test(text)) return interests[1];
  if (/render|visualization/.test(text)) return interests[0];
  return interests[5];
}

export default function ContactForm({ initialSubject = "" }: { initialSubject?: string }) {
  const [state, action] = useActionState(submitContact, { success: false, message: "" });
  const [choice, setChoice] = useState<{ base: string; value: string } | null>(null);
  const subject =
    choice?.base === initialSubject ? choice.value : initialSubject || "General enquiry";
  const activeInterest = interestFor(subject);
  const messageRef = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => {
    if (!state.message) return;
    messageRef.current?.focus({ preventScroll: true });
    messageRef.current?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "center",
    });
  }, [state.message]);

  return (
    <div className="enquiry-studio-form">
      <div className="enquiry-form-heading">
        <span className="enquiry-form-symbol">
          <MessageSquare size={21} />
        </span>
        <div>
          <h2>What are you working on?</h2>
          <p>A few details to start a useful conversation.</p>
        </div>
      </div>
      {state.message && (
        <div
          ref={messageRef}
          tabIndex={-1}
          role={state.success ? "status" : "alert"}
          className={`enquiry-feedback ${state.success ? "enquiry-success" : "enquiry-error"}`}
        >
          {state.success && <CheckCircle2 size={30} />}
          <div>
            {state.success && <h3>You’re on our list to follow up.</h3>}
            <p>{state.message}</p>
          </div>
        </div>
      )}
      {!state.success && (
        <form action={action}>
          <div className="enquiry-field-grid">
            <label className="enquiry-field">
              <span>
                Your name <span aria-hidden="true">*</span>
              </span>
              <input
                name="name"
                required
                minLength={2}
                maxLength={120}
                autoComplete="name"
                placeholder="How should we address you?"
              />
            </label>
            <label className="enquiry-field">
              <span>
                Mobile number <span aria-hidden="true">*</span>
              </span>
              <input
                name="phone"
                type="tel"
                required
                minLength={7}
                maxLength={32}
                autoComplete="tel"
                inputMode="tel"
                placeholder="+91 98765 43210"
                aria-describedby={`${id}-phone-hint`}
              />
              <small id={`${id}-phone-hint`}>Include your country code.</small>
            </label>
          </div>
          <label className="enquiry-field">
            <span>
              Email address <em>Optional</em>
            </span>
            <input
              name="email"
              type="email"
              maxLength={254}
              autoComplete="email"
              placeholder="you@yourstudio.com"
            />
          </label>
          <fieldset className="enquiry-interests">
            <legend>What can we help with?</legend>
            <div>
              {interests.map((interest) => (
                <label key={interest} className={activeInterest === interest ? "is-selected" : ""}>
                  <input
                    type="radio"
                    name="interest"
                    value={interest}
                    checked={activeInterest === interest}
                    onChange={() => setChoice({ base: initialSubject, value: interest })}
                  />
                  <span>{interest}</span>
                  {activeInterest === interest && <Check size={13} />}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="enquiry-context">
            <Sparkles size={15} />
            <span>
              Enquiring about <strong>{subject}</strong>
            </span>
          </div>
          <input name="subject" type="hidden" value={subject} />
          <label className="enquiry-field">
            <span>
              A little about your project <em>Optional</em>
            </span>
            <textarea
              name="message"
              minLength={10}
              maxLength={5000}
              rows={3}
              placeholder="Your project type, location, what you need and any timing in mind…"
            />
            <small>A short overview is enough. We can discuss the details together.</small>
          </label>
          <div className="hidden" aria-hidden="true">
            <label>
              Website
              <input name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <div className="enquiry-submit-row">
            <p>
              Your details will be used to respond to this enquiry.{" "}
              <Link href="/privacy">Privacy policy</Link>
            </p>
            <SubmitButton pending="Sending your enquiry…" className="btn-hard">
              Let’s discuss your project <ArrowUpRight size={18} />
            </SubmitButton>
          </div>
        </form>
      )}
    </div>
  );
}
