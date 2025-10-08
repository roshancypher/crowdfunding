"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CartController = void 0;
class CartController {
    cartRepository;
    constructor(cartRepository) {
        this.cartRepository = cartRepository;
    }
    async createCart(req, res) {
        try {
            const cart = await this.cartRepository.createCart();
            res.status(201).json(cart);
        }
        catch (error) {
            if (error instanceof Error) {
                res.status(400).json({ error: error.message });
            }
            else {
                res.status(500).json({ error: "Internal server error" });
            }
        }
    }
    async getCart(req, res) {
        try {
            const cart = await this.cartRepository.getCart(req.params.cartId);
            if (cart) {
                res.status(200).json(cart);
            }
            else {
                res.status(404).json({ error: "Cart not found" });
            }
        }
        catch (error) {
            res.status(500).json({ error: "Internal server error" });
        }
    }
    async addToCart(req, res) {
        try {
            const cart = await this.cartRepository.addToCart(req.params.cartId, req.body.productId, req.body.quantity);
            res.status(200).json(cart);
        }
        catch (error) {
            if (error instanceof Error) {
                res.status(400).json({ error: error.message });
            }
            else {
                res.status(500).json({ error: "Internal server error" });
            }
        }
    }
    async removeFromCart(req, res) {
        try {
            const cart = await this.cartRepository.removeFromCart(req.params.cartId, req.body.productId, req.body.quantity);
            res.status(200).json(cart);
        }
        catch (error) {
            if (error instanceof Error) {
                res.status(400).json({ error: error.message });
            }
            else {
                res.status(500).json({ error: "Internal server error" });
            }
        }
    }
    async clearCart(req, res) {
        try {
            await this.cartRepository.clearCart(req.params.cartId);
            res.status(204).end();
        }
        catch (error) {
            res.status(500).json({ error: "Internal server error" });
        }
    }
}
exports.CartController = CartController;
exports.default = CartController;
//# sourceMappingURL=CartController.js.map