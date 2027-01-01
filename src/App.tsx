import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles, Mail, Instagram, MessageCircle } from "lucide-react";
import { siteConfig } from "./data/siteConfig";
import { Hero3DCanvas } from "./components/Hero3DCanvas";
import { TiltCard } from "./components/TiltCard";

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      delay: i * 0.1,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export default function App() {
  return (
    <div className="min-h-screen bg-[#f5f2eb] text-[#111111]">
      {/* Navbar */}
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 border-b border-black/10 bg-[#f5f2eb]/85 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#" className="text-lg font-semibold tracking-[0.2em] uppercase text-[#111111]">
            {siteConfig.brand.name}
          </a>
          <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-[0.18em] text-black/65">
            <a href="#about" className="hover:text-[#8c5a3c] transition-colors">
              Philosophy
            </a>
            <a href="#services" className="hover:text-[#8c5a3c] transition-colors">
              Services
            </a>
            <a href="#work" className="hover:text-[#8c5a3c] transition-colors">
              Articles
            </a>
            <a href="#packages" className="hover:text-[#8c5a3c] transition-colors">
              Packages
            </a>
          </nav>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-4 py-2 text-xs font-medium uppercase tracking-widest text-[#f5f2eb] hover:bg-[#8c5a3c] transition-all"
          >
            Let&apos;s Talk
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </motion.header>

      {/* Hero Section with 3D WebGL Sculpture */}
      <section className="relative flex min-h-screen items-center overflow-hidden pt-20">
        <Hero3DCanvas />
        <div
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#f5f2eb] via-[#f5f2eb]/85 to-transparent lg:w-3/5"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 py-24">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={0}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-black/15 bg-black/5 px-4 py-1.5 text-[11px] uppercase tracking-[0.22em] text-[#8c5a3c]"
          >
            <Sparkles className="h-3.5 w-3.5" />
            {siteConfig.hero.badge}
          </motion.div>

          <motion.h1
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={1}
            className="font-editorial max-w-4xl text-6xl leading-[0.95] tracking-tight text-[#111111] sm:text-7xl lg:text-8xl"
          >
            {siteConfig.hero.headlineLine1}
            <br />
            <span className="italic text-[#8c5a3c]">
              {siteConfig.hero.headlineLine2}
            </span>
          </motion.h1>

          <motion.p
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={2}
            className="mt-8 max-w-xl text-base leading-relaxed text-black/70 sm:text-lg"
          >
            {siteConfig.hero.subheadline}
          </motion.p>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={3}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-[#111111] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#f5f2eb] hover:bg-[#8c5a3c] transition-colors"
            >
              {siteConfig.hero.primaryCta}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="#about"
              className="inline-flex items-center gap-2 rounded-full border border-black/25 bg-[#f5f2eb]/90 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#111111] hover:border-[#8c5a3c] hover:text-[#8c5a3c] transition-colors backdrop-blur-sm"
            >
              {siteConfig.hero.secondaryCta}
            </a>
          </motion.div>
        </div>
      </section>

      {/* Infinite Marquee */}
      <div className="border-y border-black/10 bg-[#ebe6dc] py-4 overflow-hidden">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, duration: 22, ease: "linear" }}
          className="flex w-max gap-12 whitespace-nowrap text-xs uppercase tracking-[0.28em] text-black/65"
        >
          {[...siteConfig.marquee, ...siteConfig.marquee].map((item, idx) => (
            <span key={idx} className="flex items-center gap-12">
              <span>{item}</span>
              <span className="text-[#8c5a3c]">✦</span>
            </span>
          ))}
        </motion.div>
      </div>

      {/* About / Philosophy */}
      <section id="about" className="mx-auto max-w-7xl px-6 py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            className="lg:col-span-7"
          >
            <p className="text-xs uppercase tracking-[0.25em] text-[#8c5a3c]">
              {siteConfig.about.label}
            </p>
            <h2 className="font-editorial mt-4 text-4xl leading-tight text-[#111111] sm:text-6xl">
              {siteConfig.about.title}
            </h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            custom={1}
            className="lg:col-span-5"
          >
            <p className="text-base leading-relaxed text-black/70">
              {siteConfig.about.description}
            </p>
          </motion.div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 border-t border-black/10 pt-12 sm:grid-cols-3">
          {siteConfig.about.stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={i}
              className="rounded-2xl border border-black/10 bg-[#ebe6dc]/60 p-8"
            >
              <div className="font-editorial text-5xl text-[#8c5a3c]">{stat.value}</div>
              <div className="mt-2 text-xs uppercase tracking-[0.2em] text-black/60">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="services" className="border-t border-black/10 bg-[#ebe6dc]/50 py-28">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mb-14"
          >
            <p className="text-xs uppercase tracking-[0.25em] text-[#8c5a3c]">CAPABILITIES</p>
            <h2 className="font-editorial mt-3 text-4xl text-[#111111] sm:text-5xl">
              Crafted for Modern Fashion Houses
            </h2>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2">
            {siteConfig.services.map((service, idx) => (
              <motion.div
                key={service.number}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                custom={idx}
                whileHover={{ y: -6 }}
                className="group rounded-2xl border border-black/10 bg-[#f5f2eb] p-8 transition-colors hover:border-[#8c5a3c]/60"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-[#8c5a3c]">{service.number}</span>
                  <ArrowUpRight className="h-5 w-5 text-black/30 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#8c5a3c]" />
                </div>
                <h3 className="font-editorial mt-6 text-3xl text-[#111111]">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-black/65">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio / Selected Work with 3D Tilt Cards */}
      <section id="work" className="mx-auto max-w-7xl px-6 py-28">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mb-14 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-[#8c5a3c]">SEASONAL DROP 01</p>
            <h2 className="font-editorial mt-3 text-4xl text-[#111111] sm:text-6xl">Featured Articles</h2>
          </div>
          <p className="max-w-sm text-sm text-black/60">
            Limited-batch streetwear articles. Hover to inspect in 3D.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2">
          {siteConfig.portfolio.map((project, idx) => (
            <motion.div
              key={project.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              custom={idx}
            >
              <TiltCard className="group relative overflow-hidden rounded-2xl border border-black/10 bg-[#ebe6dc]/60">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em] text-[#8c5a3c]">
                    <span>{project.category}</span>
                    <span className="font-semibold text-[#111111]">{project.year}</span>
                  </div>
                  <h3 className="font-editorial mt-2 text-2xl text-[#111111]">{project.title}</h3>
                  <p className="mt-2 text-sm text-black/65">{project.description}</p>
                  <a
                    href={siteConfig.brand.whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#111111] hover:text-[#8c5a3c] transition-colors"
                  >
                    Order Article <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Packages / Pricing Section */}
      <section id="packages" className="border-t border-black/10 bg-[#ebe6dc]/50 py-28">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mb-14 text-center"
          >
            <p className="text-xs uppercase tracking-[0.25em] text-[#8c5a3c]">INVESTMENT</p>
            <h2 className="font-editorial mt-3 text-4xl text-[#111111] sm:text-6xl">
              Built for ROI &amp; Brand Equity
            </h2>
          </motion.div>

          <div className="grid gap-6 lg:grid-cols-3">
            {siteConfig.packages.map((pkg, idx) => (
              <motion.div
                key={pkg.name}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                custom={idx}
                className={`flex flex-col justify-between rounded-2xl border p-8 transition-all ${
                  pkg.highlighted
                    ? "border-[#111111] bg-[#111111] text-[#f5f2eb] shadow-xl"
                    : "border-black/10 bg-[#f5f2eb] text-[#111111]"
                }`}
              >
                <div>
                  <span
                    className={`text-[10px] font-semibold uppercase tracking-[0.22em] ${
                      pkg.highlighted ? "text-[#d4af37]" : "text-[#8c5a3c]"
                    }`}
                  >
                    {pkg.tag}
                  </span>
                  <h3 className="font-editorial mt-3 text-3xl">{pkg.name}</h3>
                  <div className="mt-2 text-lg font-semibold">{pkg.price}</div>
                  <p
                    className={`mt-3 text-sm ${
                      pkg.highlighted ? "text-white/70" : "text-black/60"
                    }`}
                  >
                    {pkg.description}
                  </p>
                  <ul
                    className={`mt-6 space-y-3 border-t pt-6 text-sm ${
                      pkg.highlighted
                        ? "border-white/15 text-white/85"
                        : "border-black/10 text-black/80"
                    }`}
                  >
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2">
                        <span className={pkg.highlighted ? "text-[#d4af37]" : "text-[#8c5a3c]"}>
                          ✦
                        </span>
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={siteConfig.brand.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-xs font-semibold uppercase tracking-[0.18em] transition-colors ${
                    pkg.highlighted
                      ? "bg-[#f5f2eb] text-[#111111] hover:bg-[#d4af37]"
                      : "bg-[#111111] text-[#f5f2eb] hover:bg-[#8c5a3c]"
                  }`}
                >
                  Book {pkg.name}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA & Footer */}
      <footer id="contact" className="border-t border-black/10 bg-[#111111] text-[#f5f2eb] py-24">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="font-editorial mx-auto max-w-3xl text-5xl text-[#f5f2eb] sm:text-7xl"
          >
            {siteConfig.cta.title}
          </motion.h2>
          <p className="mx-auto mt-5 max-w-lg text-sm text-white/65">
            {siteConfig.cta.subtitle}
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href={siteConfig.brand.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#f5f2eb] px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#111111] hover:bg-[#8c5a3c] hover:text-[#f5f2eb] transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              {siteConfig.cta.buttonText}
            </a>
            <a
              href={`mailto:${siteConfig.brand.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white hover:border-[#d4af37] transition-colors"
            >
              <Mail className="h-4 w-4" />
              {siteConfig.brand.email}
            </a>
          </div>

          <div className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/45 sm:flex-row">
            <span>
              © {siteConfig.brand.year} {siteConfig.brand.name}. {siteConfig.brand.location}
            </span>
            <a
              href={siteConfig.brand.instagram}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#d4af37] transition-colors"
            >
              <Instagram className="h-3.5 w-3.5" />
              Instagram
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
