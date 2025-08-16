"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const auth_js_1 = require("../schemas/auth.js");
const router = (0, express_1.Router)();
const user = {
    id: "u_1",
    name: "test",
    passwordHash: bcryptjs_1.default.hashSync("password123", 8)
};
router.post("/login", (req, res) => {
    const parse = auth_js_1.AuthSchema.safeParse(req.body);
    if (!parse.success) {
        return res.status(400).json({ error: "invalid" });
    }
    const { name, password } = parse.data;
    if (name !== user.name || !bcryptjs_1.default.compareSync(password, user.passwordHash)) {
        return res.status(401).json({ error: "Invalid credentials" });
    }
    const secret = process.env.JWT_SECRET;
    if (!secret) {
        return res.status(500).json({ error: "jwt secret not found" });
    }
    const token = jsonwebtoken_1.default.sign({ sub: user.id, name }, secret, { expiresIn: "7d" });
    return res.json({
        token,
        user: { id: user.id, name }
    });
});
exports.default = router;
//# sourceMappingURL=auth.js.map