import { type Variants, motion } from "motion/react";

const services = [
  "Facials & Skincare",
  "Hair Styling & Coloring",
  "Manicure & Pedicure",
  "Waxing & Threading",
  "Bridal Makeup",
];

const priceCategories = [
  {
    category: "Facials & Skincare",
    icon: "✨",
    items: [
      { name: "Basic Facial", price: "₹300" },
      { name: "Gold Facial", price: "₹600" },
      { name: "Cleanup", price: "₹200" },
      { name: "Bleach", price: "₹150" },
    ],
  },
  {
    category: "Hair Styling",
    icon: "💇",
    items: [
      { name: "Haircut & Trim", price: "₹150" },
      { name: "Blow Dry", price: "₹200" },
      { name: "Hair Color", price: "₹800" },
      { name: "Smoothening", price: "₹2500" },
    ],
  },
  {
    category: "Manicure & Pedicure",
    icon: "💅",
    items: [
      { name: "Manicure", price: "₹250" },
      { name: "Pedicure", price: "₹300" },
      { name: "Nail Art", price: "₹200" },
      { name: "Gel Polish", price: "₹400" },
    ],
  },
  {
    category: "Waxing & Threading",
    icon: "🌸",
    items: [
      { name: "Full Arms Wax", price: "₹150" },
      { name: "Full Legs Wax", price: "₹250" },
      { name: "Eyebrow Threading", price: "₹30" },
      { name: "Upper Lip Threading", price: "₹20" },
    ],
  },
  {
    category: "Bridal Makeup",
    icon: "👰",
    items: [
      { name: "Bridal Package", price: "₹5000" },
      { name: "Party Makeup", price: "₹1500" },
      { name: "Engagement Makeup", price: "₹2500" },
    ],
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function App() {
  return (
    <div
      className="lotus-page-bg min-h-screen py-10 px-4"
      style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
    >
      {/* Decorative petal blobs */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none overflow-hidden"
      >
        <div
          className="absolute -top-32 -left-32 w-96 h-96 rounded-full opacity-30"
          style={{
            background:
              "radial-gradient(circle, oklch(0.85 0.12 345) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full opacity-25"
          style={{
            background:
              "radial-gradient(circle, oklch(0.82 0.14 355) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute top-1/2 left-3/4 w-64 h-64 rounded-full opacity-20"
          style={{
            background:
              "radial-gradient(circle, oklch(0.88 0.10 340) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Main card */}
      <motion.div
        className="lotus-card relative max-w-3xl mx-auto rounded-3xl shadow-2xl overflow-hidden"
        style={{
          boxShadow:
            "0 20px 60px oklch(0.52 0.19 352 / 0.18), 0 4px 16px oklch(0.52 0.19 352 / 0.10)",
        }}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Top decorative stripe */}
        <div
          className="h-1.5 w-full"
          style={{
            background:
              "linear-gradient(90deg, oklch(0.42 0.17 345), oklch(0.52 0.19 352), oklch(0.65 0.14 355), oklch(0.52 0.19 352), oklch(0.42 0.17 345))",
          }}
        />

        <motion.div
          className="px-8 py-10 sm:px-12 sm:py-12 text-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Header */}
          <motion.header
            data-ocid="header.section"
            className="mb-8"
            variants={itemVariants}
          >
            {/* Logo */}
            <motion.div
              className="flex justify-center mb-4"
              whileHover={{ scale: 1.05, rotate: 3 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <img
                src="/assets/generated/lotus-logo-transparent.dim_240x240.png"
                alt="Lotus Beauty Parlour Logo"
                width={120}
                height={120}
                className="object-contain"
                style={{
                  filter: "drop-shadow(0 4px 12px oklch(0.52 0.19 352 / 0.3))",
                }}
              />
            </motion.div>

            {/* Title */}
            <h1
              className="font-script leading-none mb-1"
              style={{
                fontFamily: "Fraunces, Georgia, serif",
                fontSize: "clamp(2.8rem, 8vw, 4.2rem)",
                color: "oklch(0.42 0.17 345)",
                fontWeight: 600,
              }}
            >
              Lotus
            </h1>

            <h2
              className="font-serif tracking-widest text-sm uppercase mb-5"
              style={{
                color: "oklch(0.56 0.06 345)",
                letterSpacing: "0.25em",
              }}
            >
              Beauty Parlour
            </h2>

            {/* Decorative divider */}
            <div className="flex items-center justify-center gap-3 mb-5">
              <div
                className="h-px flex-1 max-w-16"
                style={{ background: "oklch(0.52 0.19 352 / 0.3)" }}
              />
              <span
                style={{ color: "oklch(0.52 0.19 352)", fontSize: "1.2rem" }}
              >
                ✦
              </span>
              <div
                className="h-px flex-1 max-w-16"
                style={{ background: "oklch(0.52 0.19 352 / 0.3)" }}
              />
            </div>

            {/* Tagline */}
            <p
              className="font-serif italic text-xl sm:text-2xl"
              style={{ color: "oklch(0.48 0.18 350)" }}
            >
              Enhance Your Natural Beauty
            </p>
          </motion.header>

          {/* Services List */}
          <motion.section className="mb-10" variants={itemVariants}>
            <ul
              data-ocid="services.list"
              className="text-left inline-block space-y-3 text-base sm:text-lg"
              style={{ fontFamily: "Instrument Serif, Georgia, serif" }}
            >
              {services.map((service, i) => (
                <motion.li
                  key={service}
                  className="flex items-center gap-3"
                  style={{ color: "oklch(0.32 0.06 340)" }}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: 0.4 + i * 0.08,
                    duration: 0.5,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <span
                    className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                    style={{
                      background: "oklch(0.52 0.19 352 / 0.12)",
                      color: "oklch(0.42 0.17 345)",
                      border: "1.5px solid oklch(0.52 0.19 352 / 0.3)",
                    }}
                  >
                    ✓
                  </span>
                  {service}
                </motion.li>
              ))}
            </ul>
          </motion.section>

          {/* Price List */}
          <motion.section
            data-ocid="pricelist.section"
            className="mb-10 text-left"
            variants={itemVariants}
          >
            {/* Section header */}
            <div className="text-center mb-6">
              <h3
                className="font-serif"
                style={{
                  fontFamily: "Fraunces, Georgia, serif",
                  fontSize: "clamp(1.6rem, 5vw, 2.2rem)",
                  color: "oklch(0.42 0.17 345)",
                  fontWeight: 600,
                  marginBottom: "0.4rem",
                }}
              >
                Our Services & Prices
              </h3>
              <div className="flex items-center justify-center gap-3">
                <div
                  className="h-px flex-1 max-w-20"
                  style={{ background: "oklch(0.52 0.19 352 / 0.3)" }}
                />
                <span
                  style={{ color: "oklch(0.52 0.19 352)", fontSize: "1rem" }}
                >
                  ✦
                </span>
                <div
                  className="h-px flex-1 max-w-20"
                  style={{ background: "oklch(0.52 0.19 352 / 0.3)" }}
                />
              </div>
            </div>

            {/* Category cards */}
            <div className="space-y-4">
              {priceCategories.map((cat, catIdx) => (
                <div
                  key={cat.category}
                  data-ocid={`pricelist.item.${catIdx + 1}`}
                  className="rounded-2xl overflow-hidden"
                  style={{
                    background: "oklch(0.97 0.02 350 / 0.6)",
                    border: "1.5px solid oklch(0.52 0.19 352 / 0.18)",
                    boxShadow: "0 2px 12px oklch(0.52 0.19 352 / 0.08)",
                  }}
                >
                  {/* Category header */}
                  <div
                    className="flex items-center gap-2 px-5 py-2.5"
                    style={{
                      background: "oklch(0.52 0.19 352 / 0.10)",
                      borderBottom: "1px solid oklch(0.52 0.19 352 / 0.15)",
                    }}
                  >
                    <span style={{ fontSize: "1.1rem" }}>{cat.icon}</span>
                    <span
                      className="font-serif font-semibold text-sm tracking-wide uppercase"
                      style={{
                        fontFamily: "Fraunces, Georgia, serif",
                        color: "oklch(0.42 0.17 345)",
                        letterSpacing: "0.08em",
                      }}
                    >
                      {cat.category}
                    </span>
                  </div>

                  {/* Service rows */}
                  <div className="px-5 py-3 space-y-2">
                    {cat.items.map((item, itemIdx) => (
                      <div
                        key={item.name}
                        className="flex items-baseline gap-1"
                        style={{
                          paddingBottom:
                            itemIdx < cat.items.length - 1 ? "0.5rem" : "0",
                          borderBottom:
                            itemIdx < cat.items.length - 1
                              ? "1px dashed oklch(0.52 0.19 352 / 0.2)"
                              : "none",
                        }}
                      >
                        <span
                          className="flex-1 text-sm sm:text-base"
                          style={{
                            fontFamily: "Instrument Serif, Georgia, serif",
                            color: "oklch(0.32 0.06 340)",
                          }}
                        >
                          {item.name}
                        </span>
                        <span
                          className="flex-shrink-0 font-serif font-semibold text-sm sm:text-base"
                          style={{
                            fontFamily: "Fraunces, Georgia, serif",
                            color: "oklch(0.48 0.18 350)",
                          }}
                        >
                          {item.price}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Footnote */}
            <p
              className="text-center text-xs mt-3 italic"
              style={{ color: "oklch(0.62 0.05 345)" }}
            >
              * Prices may vary. Call us for the latest offers.
            </p>
          </motion.section>

          {/* Poster Showcase */}
          <motion.section
            data-ocid="poster.panel"
            className="mb-10"
            variants={itemVariants}
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 280, damping: 22 }}
            >
              <img
                src="/assets/uploads/IMG-20260218-WA0008-1.jpg"
                alt="Lotus Beauty Parlour - Enhance Your Natural Beauty"
                className="w-full max-w-sm mx-auto block rounded-2xl border-2 object-cover"
                style={{
                  borderColor: "oklch(0.52 0.19 352)",
                  boxShadow:
                    "0 8px 32px oklch(0.52 0.19 352 / 0.30), 0 2px 10px oklch(0.52 0.19 352 / 0.15)",
                }}
                loading="lazy"
              />
            </motion.div>
          </motion.section>

          {/* Contact CTA */}
          <motion.div className="mb-6" variants={itemVariants}>
            <a
              data-ocid="contact.primary_button"
              href="tel:9279089038"
              className="block w-full rounded-2xl py-5 px-6 text-center transition-all duration-300"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.52 0.19 352), oklch(0.46 0.18 345))",
                color: "oklch(0.99 0 0)",
                textDecoration: "none",
                boxShadow:
                  "0 8px 24px oklch(0.52 0.19 352 / 0.4), 0 2px 8px oklch(0.52 0.19 352 / 0.2)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow =
                  "0 12px 32px oklch(0.52 0.19 352 / 0.5), 0 4px 12px oklch(0.52 0.19 352 / 0.25)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 8px 24px oklch(0.52 0.19 352 / 0.4), 0 2px 8px oklch(0.52 0.19 352 / 0.2)";
              }}
            >
              <span
                className="font-serif"
                style={{
                  fontSize: "1.35rem",
                  fontWeight: 600,
                  letterSpacing: "0.01em",
                }}
              >
                📞 Call Now:{" "}
                <span style={{ letterSpacing: "0.04em" }}>9279089038</span>
              </span>
            </a>
          </motion.div>

          {/* Address */}
          <motion.address
            className="not-italic text-sm leading-relaxed mb-2"
            style={{ color: "oklch(0.60 0.05 345)" }}
            variants={itemVariants}
          >
            Areraj - Turkauliya Rd,
            <br />
            Jalpa Bhavani Mandir Rd, Areraj, Bihar 845411
            <br />
            <a
              href="http://www.lotusbeautyparlour.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-block underline-offset-2 hover:underline transition-colors duration-200"
              style={{ color: "oklch(0.48 0.18 350)" }}
            >
              www.lotusbeautyparlour.com
            </a>
          </motion.address>
        </motion.div>

        {/* Footer */}
        <motion.footer
          className="text-center py-5 px-8 border-t text-xs"
          style={{
            borderColor: "oklch(0.88 0.06 350)",
            color: "oklch(0.62 0.05 345)",
            fontFamily: "Instrument Serif, Georgia, serif",
          }}
          variants={itemVariants}
          initial="hidden"
          animate="visible"
        >
          <p>
            &copy; {new Date().getFullYear()} Lotus Beauty Parlour. All rights
            reserved.
          </p>
          <p className="mt-1">
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== "undefined" ? window.location.hostname : "",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline underline-offset-2 transition-colors"
              style={{ color: "oklch(0.48 0.18 350)" }}
            >
              caffeine.ai
            </a>
          </p>
        </motion.footer>

        {/* Bottom decorative stripe */}
        <div
          className="h-1 w-full"
          style={{
            background:
              "linear-gradient(90deg, transparent, oklch(0.52 0.19 352 / 0.5), transparent)",
          }}
        />
      </motion.div>
    </div>
  );
}
