"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CartModel = void 0;
const mongoose_1 = require("mongoose");
const CartItemSchema = new mongoose_1.Schema({
    productId: { type: String, required: true },
    quantity: { type: Number, required: true },
    price: { type: Number, required: true },
});
const CartSchema = new mongoose_1.Schema({
    items: { type: [CartItemSchema], default: [] },
    total: { type: Number, default: 0 },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
});
exports.CartModel = (0, mongoose_1.model)("Cart", CartSchema);
//# sourceMappingURL=CartModel.js.map