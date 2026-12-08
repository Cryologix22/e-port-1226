import shinydex from "../assets/shinydexpic.webp";
import movieFinder from "../assets/moviefinderpic.webp";
import ultraverse from "../assets/ultraversepic.webp";
import transportpic from "../assets/transportpic.webp";

const projects = [
  {
    id: "01",
    name: "ShinyDex 2.0",
    category: "Personal Project",
    description:
      "An interactive Pokémon encyclopedia built with React, featuring dynamic search, filtering, and real-time data retrieved from the PokéAPI.",
    technologies: ["React", "JavaScript", "CSS", "REST API"],
    image: shinydex,
    liveUrl: "https://shiny-dex-w-react.vercel.app/",
    githubUrl: "https://github.com/Cryologix22/shiny-dex-w-react",
  },
  {
    id: "02",
    name: "Movie Finder",
    category: "Personal Project",
    description:
      "A responsive movie discovery application featuring debounced search, persistent favorites, custom React hooks, and dynamic data from the OMDb API.",
    technologies: ["React", "Tailwind CSS", "JavaScript", "REST API"],
    image: movieFinder,
    liveUrl: "https://tailwind-movie-search-app-five.vercel.app/",
    githubUrl: "https://github.com/Cryologix22/tailwind-movie-search-app",
  },
  {
    id: "03",
    name: "NFT Marketplace",
    category: "Internship Project",
    description:
      "A collaborative frontend development project focused on responsive interfaces, interactive components, scroll animations, and professional Git workflows.",
    technologies: ["React", "CSS", "AOS", "Git"],
    image: ultraverse,
    liveUrl: "https://nicholas-internship.vercel.app/",
    githubUrl: "https://github.com/Cryologix22/nicholas-internship",
  },
  {
    id: "04",
    name: "Car Transport",
    category: "Business Website",
    description:
      "A responsive business website designed to establish a professional digital presence, communicate transportation services, and simplify customer inquiries.",
    technologies: ["HTML", "CSS", "JavaScript"],
    image: transportpic,
    liveUrl: "https://cryologix22.github.io/242-transport/",
    githubUrl: "https://github.com/Cryologix22/242-transport",
  },
];

export default projects;