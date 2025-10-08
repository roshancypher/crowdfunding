"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserController = void 0;
class UserController {
    userRepository;
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    async createUser(req, res) {
        try {
            const userData = req.body;
            const newUser = await this.userRepository.createUser(userData);
            res.status(201).json(newUser);
        }
        catch (error) {
            res.status(400).json({ error: "Bad request" });
        }
    }
    async getUser(req, res) {
        try {
            const user = await this.userRepository.getUserById(req.params.id);
            user ? res.json(user) : res.status(404).json({ error: "User not found" });
        }
        catch (error) {
            res.status(500).json({ error: "Internal server error" });
        }
    }
}
exports.UserController = UserController;
//# sourceMappingURL=UserController.js.map