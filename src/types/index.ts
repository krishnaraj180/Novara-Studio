export type NavigationItem = { label: string; href: string };
export type ServiceIcon = "pen-tool" | "code" | "shapes" | "trending-up";
export type Service = {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: ServiceIcon;
  capabilities: string[];
};
export type Project = {
  id: string;
  number: string;
  title: string;
  category: string;
  imagePath: string;
  imageAlt: string;
  description: string;
};
export type ContactFormValues = {
  name: string;
  email: string;
  message: string;
};
