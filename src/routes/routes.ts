import { Router, Response } from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { AuthSchema } from "../schemas/auth.js";
import { authenticateToken, AuthRequest } from "../middleware/auth.js";

const router = Router();

const user = {
  id: "u_1",
  name: "test",
  passwordHash: bcrypt.hashSync("password123", 8),
};

router.post("/login", (req, res) => {
  const parse = AuthSchema.safeParse(req.body);
  if (!parse.success) {
    return res.status(400).json({ error: "invalid" });
  }

  const { name, password } = parse.data;

  if (name !== user.name || !bcrypt.compareSync(password, user.passwordHash)) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    return res.status(500).json({ error: "jwt secret not found" });
  }

  const token = jwt.sign({ sub: user.id, name }, secret, { expiresIn: "7d" });

  return res.json({
    token,
    user: { id: user.id, name },
  });
});

router.get("/me", authenticateToken, (req: AuthRequest, res: Response) => {
  return res.json({
    user: req.user,
  });
});

export default router;
