import { motion } from "motion/react";

function CryoButton({
  children,
  href,
  variant = "secondary",
  className = "",
  ...props
}) {
  return (
    <motion.a
      href={href}
      className={`cryo-button cryo-button--${variant} ${className}`}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      {...props}
    >
      {children}
    </motion.a>
  );
}

export default CryoButton;
