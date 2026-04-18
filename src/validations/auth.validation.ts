import { z } from "zod";

// ✅ Register validation schema
export const registerSchema = z.object({
  body: z.object({
    tenant_name: z.string().min(2, "Tenant name is required"),

    name: z.string().min(2, "Name must be at least 2 characters"),

    email: z.string().email("Invalid email"),

    password: z.string().min(6, "Password must be at least 6 characters"),

    phone_number: z.string().min(10, "Phone number must be valid"),

    address: z.string().optional(),

    gst_number: z.string().optional(),

    currency: z.string().default("INR"),

    plan: z.string().default("free"),

    logo_url: z.string().url().optional(),

    timezone: z.string().default("Asia/Kolkata"),
  }),
});

// ✅ Login validation schema
export const loginSchema = z.object({
  body: z.object({
    email: z.string().email("Invalid email"),
    password: z.string().min(1, "Password is required"),
  }),
});
