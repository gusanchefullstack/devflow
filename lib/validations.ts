import { z } from "zod";

export const SignInSchema = z.object({
  email: z.email({ error: "Please provide a valid email address." }),
  password: z.string().min(1, { error: "Password is required." }),
});

export const SignUpSchema = z.object({
  username: z
    .string()
    .min(3, { error: "Username must be at least 3 characters long." })
    .max(30, { error: "Username cannot exceed 30 characters." })
    .regex(/^[a-zA-Z0-9_]+$/, { error: "Username can only contain letters, numbers, and underscores." }),
  email: z.email({ error: "Please provide a valid email address." }),
  password: z
    .string()
    .min(8, { error: "Password must be at least 8 characters long." })
    .max(100, { error: "Password cannot exceed 100 characters." })
    .regex(/[A-Z]/, { error: "Password must contain at least one uppercase letter." })
    .regex(/[a-z]/, { error: "Password must contain at least one lowercase letter." })
    .regex(/[0-9]/, { error: "Password must contain at least one number." })
    .regex(/[^a-zA-Z0-9]/, { error: "Password must contain at least one special character." }),
});

export type SignInValues = z.infer<typeof SignInSchema>;
export type SignUpValues = z.infer<typeof SignUpSchema>;
