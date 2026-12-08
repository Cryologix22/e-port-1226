import ContactLink from "./ContactLink";
import contactLinks from "../data/contactLinks";

function ContactInfo() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center gap-3">
        <span className="relative flex h-2 w-2">
          <span
            className="absolute inline-flex h-full w-full
                       animate-ping rounded-full
                       bg-cryo opacity-75
                       motion-reduce:animate-none"
          />
          <span
            className="relative inline-flex h-2 w-2
                       rounded-full bg-cryo
                       shadow-[0_0_12px_#00D9FF]"
          />
        </span>

        <span
          className="font-display text-xs uppercase
                     tracking-widest text-cryo text-glow"
        >
          Available for opportunities
        </span>
      </div>
      <div className="flex flex-col gap-4">
        <h3 className="font-display text-3xl md:text-4xl leading-tight">
          Let's build
          <br />
          <span className="text-cryo text-glow">something great.</span>
        </h3>
        <p className="font-body text-slate-300 leading-relaxed max-w-md">
          I'm open to frontend development roles, freelance projects, and
          collaborations. Whether you're building something new or improving an
          existing digital experience, I'd love to hear from you.
        </p>
      </div>
      <div className="flex flex-col gap-3">
        {contactLinks.map((link) => (
          <ContactLink key={link.name} {...link} />
        ))}
      </div>
    </div>
  );
}

export default ContactInfo;
