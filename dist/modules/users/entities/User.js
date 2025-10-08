"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
class User {
    name;
    email;
    age;
    id;
    createdAt;
    constructor(name, email, age, id, createdAt) {
        this.name = name;
        this.email = email;
        this.age = age;
        this.id = id;
        this.createdAt = createdAt;
        this.validate();
    }
    validate() {
        if (!this.email.includes("@"))
            throw new Error("Invalid email");
        if (this.age < 0)
            throw new Error("Age cannot be negative");
    }
}
exports.User = User;
//# sourceMappingURL=User.js.map