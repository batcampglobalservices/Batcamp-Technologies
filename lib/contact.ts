import { z } from "zod";

export const enquiryTypes = [
  { value: "business", label: "Business", hint: "Commercial conversations and company matters." },
  { value: "project", label: "Project", hint: "Software you need designed, built, or rescued." },
  { value: "partnership", label: "Partnership", hint: "Ventures, collaborations, and joint products." },
  { value: "general", label: "General", hint: "Anything else you would like to ask." },
] as const;

export type EnquiryType = (typeof enquiryTypes)[number]["value"];

export const timelines = ["As soon as possible", "Within a month", "1–3 months", "3+ months", "Just exploring"] as const;

export const partnershipKinds = [
  "Co-building a venture",
  "Investment",
  "Distribution or channel",
  "Technology partnership",
  "Something else",
] as const;

export const enquiryStatuses = [
  { value: "new", label: "New" },
  { value: "in_progress", label: "In progress" },
  { value: "replied", label: "Replied" },
  { value: "archived", label: "Archived" },
] as const;

export type EnquiryStatus = (typeof enquiryStatuses)[number]["value"];

const optionalText = (max: number, msg = "That is too long.") =>
  z.string().trim().max(max, msg).optional().or(z.literal(""));

export const contactSchema = z
  .object({
    type: z.enum(["business", "project", "partnership", "general"], {
      message: "Choose the kind of enquiry.",
    }),
    name: z.string().trim().min(2, "Please enter your name.").max(120, "That name is too long."),
    email: z.string().trim().email("Please enter a valid email address.").max(200),
    company: optionalText(160),
    phone: z
      .string()
      .trim()
      .max(40)
      .regex(/^[+()\d\s.-]*$/, "Use digits, spaces and + ( ) - only.")
      .optional()
      .or(z.literal("")),
    message: z
      .string()
      .trim()
      .min(20, "Tell us a little more — at least 20 characters.")
      .max(5000, "Please keep it under 5,000 characters."),

    // Project
    budget: optionalText(80),
    timeline: z.enum(timelines).optional().or(z.literal("")),
    // Partnership
    partnershipKind: z.enum(partnershipKinds).optional().or(z.literal("")),
    website: optionalText(200),
    // Business
    role: optionalText(120),

    // Context
    product: optionalText(60),
    sourcePath: optionalText(300),

    /** Honeypot. Real visitors never see or fill this. */
    hp: z.string().max(0).optional().or(z.literal("")),
  })
  .superRefine((v, ctx) => {
    if (v.type === "business" && !v.company) {
      ctx.addIssue({ code: "custom", path: ["company"], message: "Please tell us your company." });
    }
    if (v.type === "partnership" && !v.partnershipKind) {
      ctx.addIssue({ code: "custom", path: ["partnershipKind"], message: "Choose the kind of partnership." });
    }
    if (v.website && !/^(https?:\/\/)?[\w.-]+\.[a-z]{2,}(\/\S*)?$/i.test(v.website)) {
      ctx.addIssue({ code: "custom", path: ["website"], message: "Please enter a valid website." });
    }
  });

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactField = keyof ContactInput;
