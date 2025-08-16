import { z } from "zod";
export declare const AuthSchema: z.ZodObject<{
    name: z.ZodString;
    password: z.ZodString;
}, z.core.$strip>;
export type AuthSchemaType = z.infer<typeof AuthSchema>;
