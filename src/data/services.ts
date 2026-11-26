import type { Service } from "@/types";

export const services: Service[] = [
  {
    id: "uiux",
    number: "01",
    title: "UI/UX Design",
    description:
      "Intuitive, user-centered digital experiences that balance functionality, accessibility, and visual excellence.",
    icon: "pen-tool",
    capabilities: [
      "User Interface Design",
      "User Experience Strategy",
      "Interactive Prototyping",
    ],
  },
  {
    id: "web",
    number: "02",
    title: "Web Development",
    description:
      "Fast, scalable, and responsive websites built using modern frontend technologies.",
    icon: "code",
    capabilities: [
      "Frontend Development",
      "Responsive Websites",
      "Performance Optimization",
    ],
  },
  {
    id: "brand",
    number: "03",
    title: "Brand Identity",
    description:
      "Distinctive visual identities that communicate your brand's personality and purpose.",
    icon: "shapes",
    capabilities: ["Visual Identity", "Brand Strategy", "Design Systems"],
  },
  {
    id: "marketing",
    number: "04",
    title: "Digital Marketing",
    description:
      "Creative digital strategies that help brands connect with their audiences and grow meaningfully.",
    icon: "trending-up",
    capabilities: [
      "Digital Strategy",
      "Content Design",
      "Campaign Experiences",
    ],
  },
];
