import { LucideIcon } from "lucide-react";

export interface ServiceItem {
  id: string;
  title: string;
  icon: LucideIcon;
  shortDescription: string;
  details: string[];
  image: string;
}

export interface UnitItem {
  id: string;
  name: string;
  services: string[];
  addressUrl: string;
  image: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface TestimonialItem {
  id: number;
  name: string;
  text: string;
  role: string;
}

export interface ReasonItem {
  icon: LucideIcon;
  title: string;
  description: string;
}