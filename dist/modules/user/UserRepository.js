"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const UserModel_1 = require("../../shared/database/models/UserModel");
class UserRepository {
    async createUser(User) {
        const newUser = await UserModel_1.UserModel.create(User);
        return newUser;
    }
    async findById(userId) {
        const user = await UserModel_1.UserModel.findById(userId);
        return user;
    }
    async findByEmail(email) {
        const user = await UserModel_1.UserModel.findOne({ email });
        return user;
    }
    async findByPhone(phone) {
        const user = await UserModel_1.UserModel.findOne({ phone });
        return user;
    }
    async updateUser(userId, updateData) {
        const updatedUser = await UserModel_1.UserModel.findByIdAndUpdate(userId, updateData, {
            new: true,
            lean: true,
        });
        return updatedUser;
    }
    async deleteUser(userId) {
        const deletedUser = await UserModel_1.UserModel.findByIdAndDelete(userId);
        return deletedUser;
    }
}
exports.default = UserRepository;
//# sourceMappingURL=UserRepository.js.map