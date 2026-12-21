export const pages = {
  home: [
    "GaleoLab | Engineering, Accelerated by AI",
    "Explore GaleoLab’s planned AI platform for CAD, simulation and design optimization in mechanical, aerospace and manufacturing engineering.",
  ],
  platform: [
    "Engineering platform | GaleoLab",
    "Explore the planned workflow from CAD geometry to simulation, AI review and design optimization.",
  ],
  solutions: [
    "Engineering solutions | GaleoLab",
    "Explore design questions in mechanical engineering, aerospace and manufacturing.",
  ],
  research: [
    "Computational engineering research | GaleoLab",
    "Explore GaleoLab’s research interests in fluid dynamics, structural mechanics and design optimization.",
  ],
  company: [
    "About GaleoLab",
    "Learn about GaleoLab and its founder, Md Rakibul Islam.",
  ],
  contact: [
    "Contact GaleoLab",
    "Contact GaleoLab about engineering, research or account access.",
  ],
  "early-access": [
    "Join the waitlist | GaleoLab",
    "Request early access by email and complete your engineering profile when invited.",
  ],
  privacy: [
    "Privacy | GaleoLab",
    "How GaleoLab handles email requests and account data.",
  ],
};
export const aliases = {
  technology: "platform",
  services: "solutions",
  about: "company",
  career: "company",
  portfolio: "solutions",
  pricing: "early-access",
  developers: "platform",
};
export const accounts = [
  "login",
  "signup",
  "verify-email",
  "forgot-password",
  "update-password",
  "profile",
  "dashboard",
  "admin",
  "auth/action",
];
export function meta(key) {
  const [title, description] = Object.hasOwn(pages, key)
    ? pages[key]
    : ["GaleoLab", "GaleoLab account access"];
  const url = "https://galeolab.com/" + (key === "home" ? "" : key + "/");
  return {
    title,
    description,
    url,
    robots: Object.hasOwn(pages, key) ? "index,follow" : "noindex,nofollow",
  };
}
