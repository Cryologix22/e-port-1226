import {
  RadioTower,
  Send,
  LoaderCircle,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import GlowCard from "./GlowCard";
import { useState } from "react";
import emailjs from "@emailjs/browser";
import { motion, AnimatePresence } from "motion/react";

const inputStyles = `
  w-full rounded-md border border-cryo/20
  bg-black/30 px-4 py-3
  font-body text-frost
  placeholder:text-slate-500
  outline-none transition-all duration-300
  focus:border-cryo
  focus:shadow-[0_0_12px_#00d9ff30]
`;

const labelStyles = `
  font-display text-xs uppercase
  tracking-widest text-glacial
`;

const terminalStatus = {
  idle: {
    text: "Communication Channel Open",
    color: "text-glacial/60",
  },
  sending: {
    text: "Establishing Connection...",
    color: "text-glacial animate-pulse",
  },
  success: {
    text: "Transmission Successful",
    color: "text-cryo text-glow",
  },
  error: {
    text: "Transmission Failed — Please Retry",
    color: "text-red-400",
  },
};

function ContactForm() {
  const [status, setStatus] = useState("idle");
  async function handleSubmit(e) {
    e.preventDefault();

    if (status === "sending") return;

    const form = e.currentTarget;

    setStatus("sending");

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form,
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        },
      );

      setStatus("success");
      form.reset();
    } catch (error) {
      console.error("Transmission failed:", error);
      setStatus("error");
    }
  }

  return (
    <motion.div
      className="w-full rounded-lg"
      animate={{
        boxShadow:
          status === "success"
            ? ["0 0 0px #00d9ff00", "0 0 40px #00d9ff60", "0 0 0px #00d9ff00"]
            : "0 0 0px #00d9ff00",
      }}
      transition={{ duration: 1.2 }}
    >
      <GlowCard interactive={false} className="w-full">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-3 border-b border-cryo/20 pb-4">
            <RadioTower size={22} className="text-cryo text-glow" />
            <h3 className="font-display text-sm tracking-widest text-cryo text-glow">
              Transmission Terminal
            </h3>
            <motion.span
              className="ml-auto h-2 w-2 shrink-0 rounded-full"
              animate={{
                backgroundColor: status === "error" ? "#F87171" : "#00D9FF",
                boxShadow:
                  status === "error" ? "0 0 12px #F87171" : "0 0 12px #00D9FF",
                scale: status === "sending" ? [1, 1.5, 1] : 1,
              }}
              transition={{
                duration: 0.8,
                repeat: status === "sending" ? Infinity : 0,
              }}
            />
          </div>
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <label htmlFor="contact-name" className={labelStyles}>
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                placeholder="Your name"
                autoComplete="name"
                required
                className={inputStyles}
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="contact-email" className={labelStyles}>
                Email
              </label>

              <input
                id="contact-email"
                name="email"
                type="email"
                placeholder="Your email address"
                autoComplete="email"
                required
                className={inputStyles}
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="contact-message" className={labelStyles}>
                Message
              </label>

              <textarea
                id="contact-message"
                name="message"
                rows={5}
                placeholder="Tell me about your project..."
                required
                className={`${inputStyles} resize-y min-h-32`}
              />
            </div>
            <button
              type="submit"
              disabled={status === "sending"}
              className="cryo-button cryo-button--primary
             w-full flex items-center justify-center gap-3
             cursor-pointer disabled:cursor-not-allowed
             disabled:opacity-50"
            >
              {status === "sending" ? (
                <>
                  <LoaderCircle size={18} className="animate-spin" />
                  Transmitting...
                </>
              ) : (
                <>
                  <Send size={18} />
                  Send Transmission
                </>
              )}
            </button>
          </form>
          <div
            role="status"
            aria-live="polite"
            className="min-h-8 flex items-center justify-center"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={status}
                initial={{ opacity: 0, y: 6 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  x: status === "error" ? [0, -8, 8, -6, 6, 0] : 0,
                }}
                exit={{ opacity: 0, y: -6 }}
                transition={{
                  opacity: { duration: 0.3 },
                  y: { duration: 0.3 },
                  x: {
                    duration: 0.5,
                    delay: 0.3,
                    ease: "easeInOut",
                  },
                }}
                className={`flex items-center justify-center gap-2
        text-center font-display text-xs tracking-widest
        ${terminalStatus[status].color}`}
              >
                {status === "success" && <CheckCircle2 size={16} />}
                {status === "error" && <AlertCircle size={16} />}

                {terminalStatus[status].text}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </GlowCard>
    </motion.div>
  );
}

export default ContactForm;
