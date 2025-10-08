"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRepository = void 0;
const UserModel_1 = require("../../../shared/database/models.ts/UserModel");
class UserRepository {
    async createUser(userData) {
        const newUser = new UserModel_1.UserModel({
            name: userData.name,
            email: userData.email,
            age: userData.age,
        });
        const savedUser = await newUser.save();
        return this.mapToUserDetail(savedUser);
    }
    async getUserById(id) {
        const user = await UserModel_1.UserModel.findById(id);
        return user ? this.mapToUserDetail(user) : null;
    }
    mapToUserDetail(mongoUser) {
        return {
            id: mongoUser._id.toString(),
            name: mongoUser.name,
            email: mongoUser.email,
            age: mongoUser.age,
            createdAt: mongoUser.createdAt,
        };
    }
}
exports.UserRepository = UserRepository;
//# sourceMappingURL=UserRepository.js.map