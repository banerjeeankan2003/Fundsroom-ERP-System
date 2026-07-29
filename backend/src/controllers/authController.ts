import { Request, Response } from "express";
import bcrypt from "bcrypt";
import { generateToken } from "../utils/jwt";

const users = [
  {
    id: 1,
    username: "admin",
    password: bcrypt.hashSync("admin123", 10),
    role: "Admin",
  },
  {
    id: 2,
    username: "sales",
    password: bcrypt.hashSync("sales123", 10),
    role: "Sales",
  },
  {
    id: 3,
    username: "warehouse",
    password: bcrypt.hashSync("warehouse123", 10),
    role: "Warehouse",
  },
  {
    id: 4,
    username: "accounts",
    password: bcrypt.hashSync("accounts123", 10),
    role: "Accounts",
  },
];

export const login = async (req: Request, res: Response) => {
  const { username, password } = req.body;

  const user = users.find((u) => u.username === username);

  if (!user) {
    return res.status(401).json({
      message: "Invalid username or password",
    });
  }

  const validPassword = await bcrypt.compare(
    password,
    user.password
  );

  if (!validPassword) {
    return res.status(401).json({
      message: "Invalid username or password",
    });
  }

  const token = generateToken(
    user.id,
    user.username,
    user.role
  );

  return res.status(200).json({
    message: "Login successful",
    token,
    role: user.role,
    username: user.username,
  });
};