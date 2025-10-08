"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateUser = void 0;
const validateUser = (req, res, next) => {
    if (!req.body.name || !req.body.email) {
        res.status(400).json({ error: "Name and email are required" });
        return;
    }
    next();
};
exports.validateUser = validateUser;
//# sourceMappingURL=validateUser.js.map