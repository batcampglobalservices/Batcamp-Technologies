import { z } from "zod";

export const enquiryTypes = [
  { value: "business", label: "Business", hint: "Commercial conversations and company matters." },
  { value: "project", label: "Project", hint: "Software you need designed, built, or rescued." },
  { value: "partnership", label: "Partnership", hint: "Ventures, collaborations, and joint products." },
  { value: "general", label: "General", hint: "Anything else you would like to ask." },
] as const;

export type EnquiryType = (typeof enquiryTypes)[number]["value"];

export const contactSchema = z.object({
  type: z.enum(["business", "project", "partnership", "general"], {
    message: "Choose the kind of enquiry.",
  }),
  name: z.string().trim().min(2, "Please enter your name.").max(120, "That name is too long."),
  email: z.string().trim().email("Please enter a valid email address.").max(200),
  company: z.string().trim().max(160, "That is too long.").optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(20, "Tell us a little more — at least 20 characters.")
    .max(5000, "Please keep it under 5,000 characters."),
  /** Honeypot. Real visitors never see or fill this. */
  website: z.string().max(0).optional().or(z.literal("")),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactField = keyof ContactInput;
