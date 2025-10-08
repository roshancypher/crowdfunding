"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authenticate = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const UserRepository_1 = __importDefault(require("./UserRepository"));
const userRepo = new UserRepository_1.default();
const authenticate = async (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
        res.status(401).json({ error: "Unauthorized" });
        return;
    }
    try {
        const decoded = jsonwebtoken_1.default.verify(token, process.env.JWT_SECRET);
        const user = await userRepo.findById(decoded.userId);
        if (!user) {
            res.status(401).json({ error: "Invalid user" });
            return;
        }
        else {
            req.user = user;
            next();
        }
    }
    catch (err) {
        res.status(401).json({ error: "Invalid token" });
    }
};
exports.authenticate = authenticate;
//# sourceMappingURL=UserAuthentic.js.map