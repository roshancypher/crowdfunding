"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const UserService_1 = require("./UserService");
class UserController {
    userService;
    constructor() {
        this.userService = new UserService_1.UserService();
    }
    async createUser(req, res) {
        const userData = req.body;
        try {
            const user = await this.userService.createUser(userData);
            res.json(user);
        }
        catch (error) {
            res.status(400).json({ message: error.message });
        }
    }
    async updateUser(req, res) {
        const userId = req.params.id;
        const userData = req.body;
        try {
            const user = await this.userService.updateUser(userId, userData);
            res.json(user);
        }
        catch (error) {
            res.status(400).json({ message: error.message });
        }
    }
}
exports.default = UserController;
//# sourceMappingURL=UserController.js.map