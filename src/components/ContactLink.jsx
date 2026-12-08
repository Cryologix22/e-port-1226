import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

function ContactLink({ name, description, icon: Icon, color, href }) {
  const isExternal = href.startsWith("https://");

  return (
    <motion.a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      style={{ "--link-color": color }}
      whileHover={{ x: 6 }}
      whileTap={{ scale: 0.98 }}
      className="group flex items-center gap-4
                 rounded-md p-2
                 transition-colors duration-300
                 hover:bg-white/5"
    >
      <div
        className="flex h-12 w-12 shrink-0
                   items-center justify-center
                   rounded-md border border-cryo/20
                   bg-white/5 text-glacial
                   transition-all duration-300
                   group-hover:border-[var(--link-color)]
                   group-hover:text-[var(--link-color)]
                   group-hover:drop-shadow-[0_0_8px_var(--link-color)]"
      >
        <Icon size={22} />
      </div>
      <div className="flex flex-1 flex-col gap-1">
        <span
          className="font-display text-frost
                     transition-colors duration-300
                     group-hover:text-[var(--link-color)]"
        >
          {name}
        </span>
        <span className="font-body text-sm text-slate-400">{description}</span>
      </div>
      <ArrowUpRight
        size={18}
        className="text-glacial transition-all duration-300
                   group-hover:-translate-y-1
                   group-hover:translate-x-1
                   group-hover:text-[var(--link-color)]"
      />
    </motion.a>
  );
}

export default ContactLink;
