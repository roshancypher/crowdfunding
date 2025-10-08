import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import UserRepository from "./UserRepository";
import { User } from "./UserEntity";

const userRepo = new UserRepository();

export const authenticate = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as {
      userId: string;
    };

    const user = await userRepo.findById(decoded.userId);

    if (!user) {
      res.status(401).json({ error: "Invalid user" });
      return;
    } else {
      (req as Request & { user: User }).user = user;
      next();
    }
  } catch (err) {
    res.status(401).json({ error: "Invalid token" });
  }
};
