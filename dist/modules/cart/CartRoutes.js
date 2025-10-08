"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const CartRepository_1 = __importDefault(require("./CartRepository"));
const CartController_1 = __importDefault(require("./CartController"));
const cartRoutes = (0, express_1.Router)();
const cartRepository = new CartRepository_1.default();
const cartController = new CartController_1.default(cartRepository);
cartRoutes.post("/", cartController.createCart.bind(cartController));
cartRoutes.get("/:cartId", cartController.getCart.bind(cartController));
cartRoutes.post("/:cartId/add", cartController.addToCart.bind(cartController));
cartRoutes.post("/:cartId/remove", cartController.removeFromCart.bind(cartController));
exports.default = cartRoutes;
//# sourceMappingURL=CartRoutes.js.map