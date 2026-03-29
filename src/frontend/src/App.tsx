import { motion } from "motion/react";
import { useEffect, useState } from "react";

const menuCategories = [
  {
    emoji: "☕",
    title: "Hot Coffee",
    items: ["Espresso", "Cappuccino", "Latte"],
  },
  {
    emoji: "🧊",
    title: "Cold Coffee",
    items: ["Iced Latte", "Cold Brew"],
  },
  {
    emoji: "🥐",
    title: "Snacks",
    items: ["Croissants", "Cookies", "Sandwiches"],
  },
];

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Home", href: "#home" },
    { label: "Our Story", href: "#our-story" },
    { label: "Menu", href: "#menu" },
  ];

  function handleMobileNav(href: string) {
    setMenuOpen(false);
    // Let React close the menu, then navigate
    setTimeout(() => {
      window.location.hash = href.replace("#", "");
    }, 10);
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-coffee-cream/95 backdrop-blur-sm shadow-warm"
          : "bg-coffee-cream"
      }`}
      style={{ borderBottom: "1px solid oklch(0.843 0.035 75)" }}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          className="flex items-center gap-3"
          data-ocid="nav.link"
        >
          <span className="text-2xl">☕</span>
          <span
            className="font-serif font-bold text-lg leading-tight"
            style={{ color: "var(--coffee-espresso)" }}
          >
            Especially
            <br />
            <span
              className="text-sm font-normal tracking-widest uppercase"
              style={{ color: "var(--coffee-caramel)" }}
            >
              Coffee
            </span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-ocid="nav.link"
              className="text-sm font-medium tracking-wide transition-colors hover:text-primary"
              style={{ color: "oklch(0.35 0.04 40)" }}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#menu"
            data-ocid="nav.primary_button"
            className="px-5 py-2 rounded text-sm font-semibold tracking-wider uppercase transition-all hover:opacity-90 active:scale-95"
            style={{
              background: "var(--coffee-caramel)",
              color: "var(--coffee-cream)",
            }}
          >
            Find Us
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="md:hidden p-2"
          onClick={() => setMenuOpen((v) => !v)}
          data-ocid="nav.toggle"
          aria-label="Toggle menu"
        >
          <span
            className="block w-5 h-0.5 mb-1"
            style={{ background: "var(--coffee-espresso)" }}
          />
          <span
            className="block w-5 h-0.5 mb-1"
            style={{ background: "var(--coffee-espresso)" }}
          />
          <span
            className="block w-5 h-0.5"
            style={{ background: "var(--coffee-espresso)" }}
          />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="md:hidden px-6 pb-4 flex flex-col gap-3"
          style={{
            background: "var(--coffee-cream)",
            borderTop: "1px solid var(--coffee-tan)",
          }}
        >
          {links.map((l) => (
            <button
              key={l.href}
              type="button"
              onClick={() => handleMobileNav(l.href)}
              className="text-sm font-medium py-1 text-left"
              style={{ color: "oklch(0.35 0.04 40)" }}
            >
              {l.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => handleMobileNav("#menu")}
            className="mt-1 px-5 py-2 rounded text-sm font-semibold tracking-wider uppercase text-center"
            style={{
              background: "var(--coffee-caramel)",
              color: "var(--coffee-cream)",
            }}
            data-ocid="nav.primary_button"
          >
            Find Us
          </button>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <img
        src="/assets/generated/hero-coffeeshop.dim_1600x900.jpg"
        alt="Cozy coffee shop interior"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, oklch(0.18 0.04 38 / 0.55), oklch(0.18 0.04 38 / 0.75))",
        }}
      />

      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-sm font-medium tracking-[0.25em] uppercase mb-6"
          style={{ color: "oklch(0.82 0.08 65)" }}
        >
          Especially Coffee
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-serif font-bold leading-tight mb-6"
          style={{
            fontSize: "clamp(2.5rem, 7vw, 4rem)",
            color: "oklch(0.97 0.01 80)",
          }}
        >
          A Cup That Slows
          <br />
          <em>You Down.</em>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-lg mb-10 leading-relaxed"
          style={{ color: "oklch(0.88 0.015 78)" }}
        >
          Where every moment tastes like home.
        </motion.p>
        <motion.a
          href="#menu"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          data-ocid="hero.primary_button"
          className="inline-block px-8 py-4 rounded font-semibold tracking-wider uppercase text-sm transition-all hover:opacity-90 active:scale-95"
          style={{
            background: "var(--coffee-caramel)",
            color: "var(--coffee-cream)",
          }}
        >
          Explore the Menu
        </motion.a>
      </div>

      <div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ color: "oklch(0.75 0.02 78)" }}
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <span className="text-lg animate-bounce">↓</span>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section
      id="our-story"
      className="py-24 md:py-32"
      style={{ background: "var(--coffee-cream)" }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div
              className="absolute -top-5 -left-5 w-24 h-24 rounded-full opacity-20"
              style={{ background: "var(--coffee-caramel)" }}
            />
            <img
              src="/assets/generated/barista-pour.dim_800x900.jpg"
              alt="Barista pouring latte art"
              className="w-full rounded-lg object-cover shadow-warm"
              style={{ maxHeight: "520px" }}
            />
            <div
              className="absolute -bottom-4 -right-4 w-32 h-32 rounded-full opacity-10"
              style={{ background: "var(--coffee-espresso)" }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <p
              className="text-xs font-semibold tracking-[0.22em] uppercase mb-4"
              style={{ color: "var(--coffee-caramel)" }}
            >
              Our Story
            </p>
            <h2
              className="font-serif font-bold leading-tight mb-8"
              style={{
                fontSize: "clamp(1.75rem, 4vw, 2.6rem)",
                color: "var(--coffee-espresso)",
              }}
            >
              Born from the
              <br />
              <em>need to pause.</em>
            </h2>
            <div
              className="space-y-4 text-base"
              style={{ color: "oklch(0.35 0.04 40)", lineHeight: "1.75" }}
            >
              <p>
                There was a time when life felt too fast. Days rushed by, and
                meaningful moments became rare.
              </p>
              <p>
                In that chaos, one thing stayed constant — a simple cup of
                coffee.
              </p>
              <p>
                This coffee shop was born from that feeling. A belief that
                everyone deserves a space to pause, breathe, and reconnect.
              </p>
              <p>
                We didn’t start with a big plan — just a dream, and a love for
                coffee strong enough to bring people together.
              </p>
              <p
                style={{
                  color: "var(--coffee-caramel)",
                  fontStyle: "italic",
                  fontFamily: '"Playfair Display", Georgia, serif',
                }}
              >
                Today, every cup we serve carries that story.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function MenuSection() {
  return (
    <section
      id="menu"
      className="py-24 md:py-32"
      style={{ background: "var(--coffee-beige)" }}
    >
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p
            className="text-xs font-semibold tracking-[0.22em] uppercase mb-4"
            style={{ color: "var(--coffee-caramel)" }}
          >
            What We Serve
          </p>
          <h2
            className="font-serif font-bold"
            style={{
              fontSize: "clamp(2rem, 5vw, 3rem)",
              color: "var(--coffee-espresso)",
            }}
          >
            Our Menu
          </h2>
          <div
            className="mt-4 mx-auto w-16 h-0.5 rounded"
            style={{ background: "var(--coffee-caramel)" }}
          />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {menuCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              data-ocid={`menu.card.${i + 1}`}
              className="rounded-xl p-8 flex flex-col items-center text-center"
              style={{
                background: "var(--coffee-cream)",
                border: "1px solid var(--coffee-tan)",
                boxShadow: "0 2px 16px oklch(0.23 0.045 40 / 0.07)",
              }}
            >
              <span className="text-4xl mb-4">{cat.emoji}</span>
              <h3
                className="font-serif font-semibold text-xl mb-5"
                style={{ color: "var(--coffee-espresso)" }}
              >
                {cat.title}
              </h3>
              <ul className="space-y-3 w-full">
                {cat.items.map((item) => (
                  <li
                    key={item}
                    className="py-2 text-sm font-medium"
                    style={{
                      color: "oklch(0.38 0.04 42)",
                      borderBottom: "1px solid oklch(0.843 0.035 75 / 0.6)",
                    }}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer
      style={{
        background: "oklch(0.18 0.04 38)",
        color: "oklch(0.935 0.018 78)",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div
          className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-10"
          style={{ borderBottom: "1px solid oklch(0.35 0.03 40)" }}
        >
          <div className="flex items-center gap-3">
            <span className="text-2xl">☕</span>
            <div>
              <p
                className="font-serif font-bold text-xl"
                style={{ color: "oklch(0.955 0.014 80)" }}
              >
                Especially Coffee
              </p>
              <p
                className="text-xs tracking-widest uppercase"
                style={{ color: "oklch(0.62 0.07 55)" }}
              >
                Pause. Breathe. Reconnect.
              </p>
            </div>
          </div>

          <nav className="flex flex-wrap gap-6">
            {["#home", "#our-story", "#menu"].map((href, i) => (
              <a
                key={href}
                href={href}
                className="text-sm transition-opacity hover:opacity-100"
                style={{ color: "oklch(0.72 0.03 70)", opacity: 0.85 }}
              >
                {["Home", "Our Story", "Menu"][i]}
              </a>
            ))}
          </nav>
        </div>

        <div
          className="pt-8 flex flex-col md:flex-row items-center justify-between gap-3 text-xs"
          style={{ color: "oklch(0.58 0.025 65)" }}
        >
          <p>© {year} Especially Coffee. All rights reserved.</p>
          <a
            href={caffeineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-80 transition-opacity"
          >
            Built with ❤️ using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen">
      <Nav />
      <main>
        <Hero />
        <AboutSection />
        <MenuSection />
      </main>
      <Footer />
    </div>
  );
}
