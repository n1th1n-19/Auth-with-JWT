import { z } from "zod";
export const AuthSchema = z.object({
    name: z.string().min(3, "Requried"),
    password: z.string().min(8, "Required"),
});
//# sourceMappingURL=auth.js.map