import { Snowflake } from "lucide-react";
import { motion } from "motion/react";
import BackToTop from "./BackToTop";
import contactLinks from "../data/contactLinks";
import Logo from "../assets/nc-logo-tp.webp";
import StatusIndicator from "./StatusIndicator";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 1.5, ease: "easeOut" }}
      className="relative w-full px-6 pt-12 pb-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-12">
          <div
            className="h-px flex-1 bg-gradient-to-r
            from-transparent to-cryo/60"
          />
          <div
            className="h-2.5 w-2.5 rotate-45
            border border-cryo bg-cryo/20
            shadow-[0_0_12px_#00d9ff80] text-glow"
          />
          <div
            className="h-px flex-1 bg-gradient-to-l
            from-transparent to-cryo/60"
          />
        </div>
        <div className="flex items-center justify-between gap-6 pb-8">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <Snowflake
                size={28}
                className="text-cryo drop-shadow-[0_0_8px_#00d9ff80] text-glow"
              />
              <span className="font-display text-xl font-semibold text-frost">
                Cryo
                <span className="text-cryo text-glow">Genesis</span>
              </span>
            </div>
            <p className="font-body text-sm text-slate-400">
              Engineered with purpose. Built with precision.
            </p>
            <div className="flex items-center gap-3 mt-3">
              <div
                className="relative h-16 w-16 shrink-0
    flex items-center justify-center"
              >
                <img
                  src={Logo}
                  alt="Nicholas Cavaciuti personal logo"
                  width={253}
                  height={256}
                  loading="lazy"
                  decoding="async"
                  className="h-16 w-16 shrink-0 object-contain
    drop-shadow-[0_0_8px_#00d9ff60]"
                />
              </div>
              <div className="h-8 w-px shrink-0 bg-cryo/20" />
              <div className="flex flex-col gap-1">
                <span
                  className="font-display text-[10px]
      uppercase tracking-widest text-glacial/60"
                >
                  Designed & Developed by
                </span>
                <span className="font-body text-sm font-medium text-frost">
                  Nicholas Cavaciuti
                </span>
              </div>
            </div>
          </div>
          <BackToTop />
        </div>
        <div
          className="flex flex-col sm:flex-row
          items-center justify-between gap-6
          border-t border-cryo/15 pt-8"
        >
          <p className="font-body text-xs text-slate-400">
            © {year} Nicholas Cavaciuti. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            {contactLinks.map(({ name, href, icon: Icon, color }) => {
              const isExternal = href.startsWith("https://");

              return (
                <motion.a
                  key={name}
                  href={href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  aria-label={name}
                  style={{ "--link-color": color }}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  className="text-slate-400 cursor-pointer
                    transition-colors duration-300
                    hover:text-[var(--link-color)]
                    hover:drop-shadow-[0_0_8px_var(--link-color)]
                    focus-visible:outline-2 focus-visible:outline-cryo"
                >
                  <Icon size={20} />
                </motion.a>
              );
            })}
          </div>
        </div>
        <div className="mt-10 flex justify-center">
          <StatusIndicator
            label="ALL SYSTEMS OPERATIONAL"
            className="font-display text-[10px]
      tracking-[0.2em] text-glacial/70"
          />
        </div>
      </div>
    </motion.footer>
  );
}

export default Footer;
