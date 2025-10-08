"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const UserController_1 = require("../controllers/UserController");
const UserRepository_1 = require("../repositories/UserRepository");
const validateUser_1 = require("../middlewares/validateUser");
const router = (0, express_1.Router)();
const userRepository = new UserRepository_1.UserRepository();
const userController = new UserController_1.UserController(userRepository);
router.post("/", validateUser_1.validateUser, userController.createUser.bind(userController));
router.get("/:id", userController.getUser.bind(userController));
exports.default = router;
//# sourceMappingURL=UserRoutes.js.map