"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthSchema = void 0;
const zod_1 = require("zod");
exports.AuthSchema = zod_1.z.object({
    name: zod_1.z.string().min(3, "Requried"),
    password: zod_1.z.string().min(8, "Required"),
});
//# sourceMappingURL=auth.js.map