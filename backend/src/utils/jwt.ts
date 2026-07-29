import jwt from "jsonwebtoken";

export const generateToken = (
  id: number,
  username: string,
  role: string
) => {
  const JWT_SECRET = process.env.JWT_SECRET;

  console.log("JWT_SECRET =", JWT_SECRET);

  return jwt.sign(
    {
      id,
      username,
      role,
    },
    JWT_SECRET!,
    {
      expiresIn: "24h",
    }
  );
};