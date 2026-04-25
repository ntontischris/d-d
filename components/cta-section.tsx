"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { ArrowUpRight, Check } from "lucide-react"

export function CTASection() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    company: "",
    role: "",
    pain: "",
    email: "",
  })

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(`[d&d.ai] design partner — ${form.company}`)
    const body = encodeURIComponent(
      `Company: ${form.company}\nRole: ${form.role}\nWhat's broken: ${form.pain}\nEmail: ${form.email}`
    )
    window.location.href = `mailto:hello@dnd.ai?subject=${subject}&body=${body}`
    setSubmitted(true)
  }

  return (
    <section
      id="partner"
      className="relative py-32 md:py-44 px-6 md:px-10 overflow-hidden"
    >
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(40vw 50vh at 80% 20%, rgba(255,61,127,0.18), transparent 60%)",
        }}
      />
      <div className="grid-lines opacity-40" />

      <div className="relative max-w-[1400px] mx-auto grid md:grid-cols-12 gap-10 md:gap-16">
        <div className="md:col-span-6">
          <span className="eyebrow-muted">07 — design partners</span>

          <h2 className="mt-6 font-display text-[44px] sm:text-[60px] md:text-[88px] leading-[0.95] tracking-[-0.03em]">
            Δεν πουλάμε <span className="italic text-[var(--text-subtle)]">software.</span><br />
            Χτίζουμε{" "}
            <span className="italic text-[var(--magenta-hot)]">μαζί σου.</span>
          </h2>

          <p className="mt-8 text-[15px] md:text-[17px] leading-[1.7] text-[var(--text-secondary)] max-w-[52ch]">
            Δεχόμαστε 5 design partners για το πρώτο κύμα. Πληρώνεις λιγότερα,
            έχεις πρόσβαση πριν από όλους, και βοηθάς να φτιαχτεί το προϊόν
            πάνω στις δικές σου ανάγκες.
          </p>

          <ul className="mt-10 space-y-3 font-mono text-[12px] tracking-[0.05em] text-[var(--text-secondary)]">
            {[
              "Εβδομαδιαία 1-on-1 με την ομάδα",
              "Roadmap επηρεασμένο από εσένα",
              "Lifetime founder pricing",
              "Πλήρης πρόσβαση στο α' release",
            ].map((b, i) => (
              <motion.li
                key={i}
                className="flex items-center gap-3"
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
              >
                <Check size={14} className="text-[var(--plasma-mint)] shrink-0" />
                {b}
              </motion.li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-6">
          <form onSubmit={onSubmit} className="surface p-8 md:p-10 space-y-7">
            <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.25em] uppercase text-[var(--text-muted)]">
              <span>application // 0 of 5 spots taken</span>
              <span className="flex items-center gap-2">
                <span className="signal-dot" />
                <span className="text-[var(--signal-online)]">accepting</span>
              </span>
            </div>

            <Field
              label="01 — Επωνυμία επιχείρησης"
              value={form.company}
              onChange={(v) => setForm({ ...form, company: v })}
              placeholder="Acme Hellas A.E."
            />
            <Field
              label="02 — Ο ρόλος σου"
              value={form.role}
              onChange={(v) => setForm({ ...form, role: v })}
              placeholder="CEO / IT Director / Owner"
            />
            <Field
              label="03 — Τι σε ενοχλεί περισσότερο σήμερα;"
              value={form.pain}
              onChange={(v) => setForm({ ...form, pain: v })}
              placeholder="Σε μία πρόταση"
              textarea
            />
            <Field
              label="04 — Email"
              value={form.email}
              onChange={(v) => setForm({ ...form, email: v })}
              placeholder="you@company.com"
              type="email"
            />

            <button type="submit" className="btn-magenta w-full justify-between">
              {submitted ? "Εστάλη — θα επικοινωνήσουμε" : "Apply"}
              <ArrowUpRight size={14} strokeWidth={2.4} />
            </button>

            <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--text-subtle)] text-center">
              Δεν αποθηκεύουμε τίποτα — ανοίγει το mail σου.
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  textarea = false,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  placeholder?: string
  type?: string
  textarea?: boolean
}) {
  const common =
    "w-full bg-transparent border-0 border-b border-[var(--space-line-strong)] focus:border-[var(--plasma-mint)] focus:outline-none py-3 text-[15px] text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] transition-colors"
  return (
    <label className="block">
      <span className="block font-mono text-[10px] tracking-[0.25em] uppercase text-[var(--text-muted)] mb-1.5">
        {label}
      </span>
      {textarea ? (
        <textarea
          className={common + " resize-none"}
          rows={2}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          required
        />
      ) : (
        <input
          type={type}
          className={common}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          required
        />
      )}
    </label>
  )
}
