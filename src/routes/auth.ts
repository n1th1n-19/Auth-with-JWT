import { Router, Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { AuthSchema } from "../schemas/auth.js";

const router = Router();

const user = {
  id: "u_1",
  name: "test",
  passwordHash: bcrypt.hashSync("password123", 8)
};

interface AuthRequest extends Request {
  user?: { id: string; name: string };
}

const authenticateToken = (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: "Access token required" });
  }

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    return res.status(500).json({ error: "jwt secret not found" });
  }

  jwt.verify(token, secret, (err, decoded) => {
    if (err) {
      return res.status(403).json({ error: "Invalid or expired token" });
    }
    
    const payload = decoded as { sub: string; name: string };
    req.user = { id: payload.sub, name: payload.name };
    next();
  });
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
    user: { id: user.id, name }
  });
});

router.get("/me", authenticateToken, (req: AuthRequest, res: Response) => {
  return res.json({
    user: req.user
  });
});

export default router;