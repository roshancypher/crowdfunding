"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CartRepository = void 0;
const CartModel_1 = require("../../shared/database/models/CartModel");
class CartRepository {
    async createCart() {
        const newcart = new CartModel_1.CartModel();
        const savedcart = await newcart.save();
        return this.mapToCartDetail(savedcart);
    }
    async getCart(cartId) {
        const cart = await CartModel_1.CartModel.findById(cartId);
        return cart ? this.mapToCartDetail(cart) : null;
    }
    async addToCart(cartId, productId, quantity) {
        const cart = await CartModel_1.CartModel.findById(cartId);
        if (!cart) {
            throw new Error("Cart not found");
        }
        else {
            const itemIndex = cart.items.findIndex((item) => item.productId === productId);
            if (itemIndex === -1) {
                cart.items.push({ productId, quantity, price: 0 });
            }
            else {
                cart.items[itemIndex].quantity += quantity;
            }
            cart.updatedAt = new Date();
            await cart.save();
            return this.mapToCartDetail(cart);
        }
    }
    async removeFromCart(cartId, productId, quantity) {
        const cart = await CartModel_1.CartModel.findById(cartId);
        if (!cart) {
            throw new Error("Cart not found");
        }
        else {
            const itemIndex = cart.items.findIndex((item) => item.productId === productId);
            if (itemIndex === -1) {
                throw new Error("Item not found in cart");
            }
            else {
                cart.items[itemIndex].quantity -= quantity;
                if (cart.items[itemIndex].quantity <= 0) {
                    cart.items.splice(itemIndex, 1);
                }
                cart.updatedAt = new Date();
                await cart.save();
                return this.mapToCartDetail(cart);
            }
        }
    }
    async clearCart(cartId) {
        const cart = await CartModel_1.CartModel.findById(cartId);
        if (!cart) {
            throw new Error("Cart not found");
        }
        cart.items = [];
        cart.updatedAt = new Date();
        await cart.save();
    }
    mapToCartDetail(mongoCart) {
        return {
            id: mongoCart._id.toString(),
            items: mongoCart.items,
            total: mongoCart.total,
            createdAt: mongoCart.createdAt,
            updatedAt: mongoCart.updatedAt,
        };
    }
}
exports.CartRepository = CartRepository;
exports.default = CartRepository;
//# sourceMappingURL=CartRepository.js.map