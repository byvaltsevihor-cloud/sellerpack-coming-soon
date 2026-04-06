"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

const content = {
  ua: {
    badge: "Незабаром",
    headline1: "Платформа для",
    headline2: "B2B друку",
    sub: "Каталог друкованої та промо-продукції. Візитки, банери, стикери, текстиль — запит на ціну без зайвих дзвінків.",
    placeholder: "your@email.com",
    cta: "Повідомити мене",
    success: "Дякуємо! Повідомимо про запуск.",
    features: ["Друкована продукція", "Промо-товари", "Текстиль", "Широкий формат"],
  },
  en: {
    badge: "Coming Soon",
    headline1: "Platform for",
    headline2: "B2B Printing",
    sub: "Catalog of printed and promotional products. Business cards, banners, stickers, apparel — request a quote without unnecessary calls.",
    placeholder: "your@email.com",
    cta: "Notify Me",
    success: "Thank you! We'll notify you at launch.",
    features: ["Print Materials", "Promo Items", "Apparel", "Wide Format"],
  },
}

export default function ComingSoonPage() {
  const [lang, setLang] = useState<"ua" | "en">("ua")
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const t = content[lang]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) setSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-white overflow-hidden relative flex flex-col">

      {/* Background gradient blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(0,166,81,0.12) 0%, transparent 70%)" }}
          animate={{ scale: [1, 1.1, 1], x: [0, 20, 0], y: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(0,166,81,0.08) 0%, transparent 70%)" }}
          animate={{ scale: [1, 1.15, 1], x: [0, -15, 0], y: [0, 15, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px]"
          style={{ background: "radial-gradient(ellipse, rgba(0,166,81,0.04) 0%, transparent 60%)" }}
          animate={{ rotate: [0, 5, 0, -5, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Floating geometric shapes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {[
          { x: "10%", y: "15%", size: 6, delay: 0, duration: 4 },
          { x: "85%", y: "20%", size: 4, delay: 1, duration: 5 },
          { x: "75%", y: "70%", size: 8, delay: 2, duration: 6 },
          { x: "15%", y: "75%", size: 5, delay: 0.5, duration: 4.5 },
          { x: "50%", y: "10%", size: 3, delay: 1.5, duration: 3.5 },
          { x: "90%", y: "50%", size: 4, delay: 3, duration: 5.5 },
        ].map((s, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-[#00A651]"
            style={{ left: s.x, top: s.y, width: s.size, height: s.size, opacity: 0.2 }}
            animate={{ y: [0, -20, 0], opacity: [0.2, 0.5, 0.2] }}
            transition={{ duration: s.duration, repeat: Infinity, ease: "easeInOut", delay: s.delay }}
          />
        ))}
        {/* Rotating squares */}
        {[
          { x: "5%", y: "40%", size: 20, delay: 0 },
          { x: "92%", y: "35%", size: 14, delay: 1.5 },
          { x: "20%", y: "85%", size: 16, delay: 3 },
        ].map((s, i) => (
          <motion.div
            key={`sq-${i}`}
            className="absolute border border-[#00A651]/20"
            style={{ left: s.x, top: s.y, width: s.size, height: s.size }}
            animate={{ rotate: [0, 90, 180, 270, 360] }}
            transition={{ duration: 8 + i * 2, repeat: Infinity, ease: "linear", delay: s.delay }}
          />
        ))}
      </div>

      {/* Header */}
      <motion.header
        className="relative z-10 flex items-center justify-between px-6 py-5 sm:px-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-[#00A651] rounded-sm" />
          <span className="font-semibold text-gray-900 tracking-tight text-lg">Sellerpack</span>
        </div>
        {/* Language switcher */}
        <div className="flex items-center gap-1 bg-gray-100 rounded-full p-1">
          {(["ua", "en"] as const).map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 ${
                lang === l ? "bg-white text-gray-900 shadow-sm" : "text-gray-400 hover:text-gray-600"
              }`}
            >
              {l.toUpperCase()}
            </button>
          ))}
        </div>
      </motion.header>

      {/* Main content */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-10 text-center">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-8"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#00A651]/30 bg-[#00A651]/5 text-[#00A651] text-sm font-medium">
            <motion.span
              className="w-1.5 h-1.5 rounded-full bg-[#00A651]"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            <AnimatePresence mode="wait">
              <motion.span
                key={lang}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.2 }}
              >
                {t.badge}
              </motion.span>
            </AnimatePresence>
          </span>
        </motion.div>

        {/* Headline */}
        <div className="mb-6 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div key={lang}>
              <motion.h1
                className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-light text-gray-900 tracking-tight leading-tight"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
              >
                <motion.span
                  className="block"
                  initial={{ y: 60, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  {t.headline1}
                </motion.span>
                <motion.span
                  className="block font-semibold"
                  style={{ background: "linear-gradient(135deg, #00A651 0%, #00d068 50%, #00A651 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", backgroundSize: "200% 100%" }}
                  initial={{ y: 60, opacity: 0 }}
                  animate={{ y: 0, opacity: 1, backgroundPosition: ["0% 0%", "100% 0%", "0% 0%"] }}
                  transition={{
                    y: { duration: 0.7, delay: 0.45, ease: [0.22, 1, 0.36, 1] },
                    opacity: { duration: 0.7, delay: 0.45 },
                    backgroundPosition: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }
                  }}
                >
                  {t.headline2}
                </motion.span>
              </motion.h1>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Subtitle */}
        <motion.div
          className="mb-10 max-w-lg overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <AnimatePresence mode="wait">
            <motion.p
              key={lang}
              className="text-gray-400 text-base sm:text-lg leading-relaxed"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {t.sub}
            </motion.p>
          </AnimatePresence>
        </motion.div>

        {/* Feature pills */}
        <motion.div
          className="flex flex-wrap justify-center gap-2 mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          <AnimatePresence mode="wait">
            <motion.div key={lang} className="flex flex-wrap justify-center gap-2">
              {t.features.map((f, i) => (
                <motion.span
                  key={f}
                  className="px-3 py-1 bg-gray-50 border border-gray-200 rounded-full text-xs text-gray-500 font-medium"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: i * 0.07 }}
                >
                  {f}
                </motion.span>
              ))}
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Email form */}
        <motion.div
          className="w-full max-w-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-2"
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <input
                  type="email"
                  placeholder={t.placeholder}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#00A651]/30 focus:border-[#00A651] transition-all shadow-sm"
                  required
                />
                <motion.button
                  type="submit"
                  className="px-6 py-3 bg-[#00A651] text-white text-sm font-medium rounded-xl hover:bg-[#00913D] transition-colors shadow-lg shadow-[#00A651]/20 whitespace-nowrap"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={lang}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      {t.cta}
                    </motion.span>
                  </AnimatePresence>
                </motion.button>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                className="flex items-center justify-center gap-2 px-5 py-3.5 bg-[#00A651]/5 border border-[#00A651]/20 rounded-xl"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <motion.div
                  className="w-5 h-5 rounded-full bg-[#00A651] flex items-center justify-center shrink-0"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15, delay: 0.1 }}
                >
                  <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                    <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </motion.div>
                <span className="text-sm text-[#00A651] font-medium">{t.success}</span>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </main>

      {/* Footer */}
      <motion.footer
        className="relative z-10 flex items-center justify-center gap-6 px-6 py-5 text-xs text-gray-400"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1 }}
      >
        <span>sellerpack.ua</span>
        <span className="text-gray-200">·</span>
        <span>info@sellerpack.ua</span>
        <span className="text-gray-200">·</span>
        <span>© 2025</span>
      </motion.footer>
    </div>
  )
}
