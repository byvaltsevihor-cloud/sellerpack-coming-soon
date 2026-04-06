"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

const t = {
  ua: {
    status: "Сайт в розробці",
    desc: "Ми працюємо над новою платформою. Залиште контакт — повідомимо про запуск.",
    name: "Ім'я",
    email: "Email",
    message: "Повідомлення (необов'язково)",
    cta: "Надіслати",
    success: "Отримали! Повідомимо про запуск.",
  },
  en: {
    status: "Site under construction",
    desc: "We're building something new. Leave your contact — we'll let you know when we launch.",
    name: "Name",
    email: "Email",
    message: "Message (optional)",
    cta: "Send",
    success: "Got it! We'll notify you at launch.",
  },
}

function FadeUp({ delay, children, className }: { delay: number; children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export default function Page() {
  const [lang, setLang] = useState<"ua" | "en">("ua")
  const [form, setForm] = useState({ name: "", email: "", message: "" })
  const [submitted, setSubmitted] = useState(false)
  const c = t[lang]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (form.email) setSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-[#f8f8f6] flex flex-col">

      {/* Top bar */}
      <motion.div
        className="flex items-center justify-between px-8 py-6"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}
      >
        <span className="text-sm font-mono text-gray-400 tracking-widest uppercase">Sellerpack</span>
        <div className="flex items-center gap-1 text-xs font-mono">
          {(["ua", "en"] as const).map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              className={`px-2 py-1 rounded transition-colors ${lang === l ? "text-gray-900" : "text-gray-400 hover:text-gray-600"}`}
            >
              {l.toUpperCase()}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Center content */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-lg">

          {/* Status */}
          <FadeUp delay={0.1}>
            <span className="inline-flex items-center gap-2 text-xs font-mono text-gray-400 tracking-wider uppercase mb-10 block">
              <motion.span
                className="inline-block w-1.5 h-1.5 rounded-full bg-[#00A651]"
                animate={{ opacity: [1, 0.2, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
              <AnimatePresence mode="wait">
                <motion.span key={lang} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                  {c.status}
                </motion.span>
              </AnimatePresence>
            </span>
          </FadeUp>

          {/* Brand */}
          <FadeUp delay={0.2}>
            <h1 className="text-7xl sm:text-8xl font-light text-gray-900 tracking-tighter mb-6 leading-none">
              Seller<span className="text-[#00A651]">pack</span>
            </h1>
          </FadeUp>

          {/* Description */}
          <FadeUp delay={0.3}>
            <AnimatePresence mode="wait">
              <motion.p
                key={lang}
                className="text-gray-400 text-base leading-relaxed mb-12 max-w-sm"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                {c.desc}
              </motion.p>
            </AnimatePresence>
          </FadeUp>

          {/* Divider */}
          <FadeUp delay={0.4}>
            <div className="h-px bg-gray-200 mb-10" />
          </FadeUp>

          {/* Form */}
          <FadeUp delay={0.5}>
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-3"
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder={c.name}
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="px-4 py-3 bg-white border border-gray-200 text-sm text-gray-900 placeholder-gray-400 rounded-lg focus:outline-none focus:border-gray-400 transition-colors"
                    />
                    <input
                      type="email"
                      placeholder={c.email}
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="px-4 py-3 bg-white border border-gray-200 text-sm text-gray-900 placeholder-gray-400 rounded-lg focus:outline-none focus:border-gray-400 transition-colors"
                      required
                    />
                  </div>
                  <textarea
                    placeholder={c.message}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    rows={3}
                    className="px-4 py-3 bg-white border border-gray-200 text-sm text-gray-900 placeholder-gray-400 rounded-lg focus:outline-none focus:border-gray-400 transition-colors resize-none"
                  />
                  <motion.button
                    type="submit"
                    className="self-start px-6 py-3 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-700 transition-colors"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <AnimatePresence mode="wait">
                      <motion.span key={lang} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
                        {c.cta}
                      </motion.span>
                    </AnimatePresence>
                  </motion.button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                >
                  <motion.div
                    className="w-6 h-6 rounded-full bg-[#00A651] flex items-center justify-center shrink-0"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 15, delay: 0.15 }}
                  >
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                      <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </motion.div>
                  <span className="text-sm text-gray-600">{c.success}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </FadeUp>
        </div>
      </div>

      {/* Footer */}
      <motion.div
        className="px-8 py-6 flex items-center justify-between text-xs font-mono text-gray-300"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.9 }}
      >
        <span>sellerpack.ua</span>
        <span>© 2025</span>
      </motion.div>
    </div>
  )
}
