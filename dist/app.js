"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const ErrorHandler_1 = require("./shared/middleware/ErrorHandler");
const UserRoutes_1 = __importDefault(require("./modules/user/UserRoutes"));
const UserAuthentic_1 = require("./modules/user/UserAuthentic");
const app = (0, express_1.default)();
// Middleware
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
// Routes
//app.use("/users", router);
app.use("/users", UserAuthentic_1.authenticate, UserRoutes_1.default);
// Error Handling
app.use(ErrorHandler_1.errorHandler);
exports.default = app;
//# sourceMappingURL=app.js.map