import { Request, Response } from "express";
import { UserService } from "./UserService";

export default class UserController {
  private userService: UserService;
  constructor() {
    this.userService = new UserService();
  }
  async createUser(req: Request, res: Response) {
    const userData = req.body;
    try {
      const user = await this.userService.createUser(userData);
      res.json(user);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  async updateUser(req: Request, res: Response) {
    const userId = req.params.id;
    const userData = req.body;
    try {
      const user = await this.userService.updateUser(userId, userData);
      res.json(user);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }
}
