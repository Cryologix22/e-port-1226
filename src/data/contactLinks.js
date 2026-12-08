import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const contactLinks = [
  {
    name: "Email",
    description: "Direct communication",
    icon: Mail,
    color: "#00D9FF",
    href: "mailto:cryologix22@gmail.com",
  },
  {
    name: "GitHub",
    description: "Explore my repositories",
    icon: FaGithub,
    color: "#F4FAFF",
    href: "https://github.com/cryologix22",
  },
  {
    name: "LinkedIn",
    description: "Connect professionally",
    icon: FaLinkedin,
    color: "#0A66C2",
    href: "https://www.linkedin.com/in/nicholas-cavaciuti-b3289513b",
  },
];

export default contactLinks;