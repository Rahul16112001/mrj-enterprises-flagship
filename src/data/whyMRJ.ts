export interface WhyMRJItem {
  number: string;
  title: string;
  statement: string;
  description: string;
  iconName: string;
}

export const WHY_MRJ_DATA: WhyMRJItem[] = [
  {
    number: "01",
    title: "CUSTOM-BUILT",
    statement: "No generic templates or one-size-fits-all shortcuts.",
    description: "Every product we engineer is tailored specifically to your unique business workflow, branding, and scale requirements.",
    iconName: "Sliders"
  },
  {
    number: "02",
    title: "FULL-STACK OWNERSHIP",
    statement: "One cohesive team from UI design to backend deployment.",
    description: "No fragmented handoffs or finger-pointing. We manage design, frontend, backend APIs, mobile apps, and cloud hosting end-to-end.",
    iconName: "Layers"
  },
  {
    number: "03",
    title: "PRODUCT THINKING",
    statement: "We focus on solving business problems, not just writing code.",
    description: "Great software drives revenue, cuts operational costs, and delights users. We align technical decisions with your business goals.",
    iconName: "Target"
  },
  {
    number: "04",
    title: "AI-READY ARCHITECTURE",
    statement: "We integrate AI where it delivers measurable commercial value.",
    description: "From intelligent automation bots to recommendation algorithms, we build modern systems prepared for the AI era.",
    iconName: "BrainCircuit"
  },
  {
    number: "05",
    title: "TRANSPARENT COLLABORATION",
    statement: "Clear communication, honest timelines, and continuous progress.",
    description: "You get direct access to engineering leadership, regular working demo updates, and complete transparency into every milestone.",
    iconName: "MessageCircle"
  },
  {
    number: "06",
    title: "BUILT FOR THE LONG-TERM",
    statement: "Clean codebases engineered to evolve as you scale.",
    description: "We use modern, battle-tested technologies so your digital product remains fast, secure, and easily maintainable for years to come.",
    iconName: "ShieldCheck"
  }
];
