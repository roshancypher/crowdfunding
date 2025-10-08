"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Cart = void 0;
class Cart {
    items;
    total;
    id;
    createdAt;
    updatedAt;
    constructor(items = [], total = 0, id, createdAt, updatedAt) {
        this.items = items;
        this.total = total;
        this.id = id;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.calculateTotal();
    }
    calculateTotal() {
        this.total = this.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    }
}
exports.Cart = Cart;
//# sourceMappingURL=cart.js.map