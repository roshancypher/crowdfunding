"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const UserRepository_1 = __importDefault(require("./UserRepository"));
const bcrypt_1 = __importDefault(require("bcrypt"));
const mongoose_1 = __importDefault(require("mongoose"));
const UserEntity_1 = require("./UserEntity");
class UserService {
    userRepository;
    constructor() {
        this.userRepository = new UserRepository_1.default();
    }
    async createUser(userData) {
        const { email, phone, password, role } = userData;
        if (!email || !phone || !password) {
            throw new Error("Missing required fields");
        }
        // Check if email or phone already exists
        const existingUser = await this.userRepository.findByEmail(email);
        if (existingUser) {
            throw new Error("Email is already in use");
        }
        const existingPhoneUser = await this.userRepository.findByPhone(phone);
        if (existingPhoneUser) {
            throw new Error("Phone number is already in use");
        }
        // Hash the password securely
        const passwordHash = await bcrypt_1.default.hash(password, 10);
        // Ensure roles are valid and set default role if missing
        const validRoles = role?.length
            ? role
            : [UserEntity_1.UserRoles.ANONYMOUS, UserEntity_1.UserRoles.DONOR];
        // Create user in the database
        return this.userRepository.createUser({
            ...userData,
            password,
            role: validRoles,
            createdAt: new Date(),
            updatedAt: new Date(),
        });
    }
    async updateUser(userId, updateData) {
        if (!mongoose_1.default.Types.ObjectId.isValid(userId)) {
            throw new Error("Invalid ObjectId");
        }
        const allowedFields = [
            "firstName",
            "middleName",
            "lastName",
            "email",
            "phone",
            "passwordHash",
            "role",
            "kyc",
            "socialMediaOauth",
            "organizationDetails",
        ];
        const updateFields = Object.keys(updateData);
        const isValidUpdate = updateFields.every((field) => allowedFields.includes(field));
        if (!isValidUpdate) {
            throw new Error("Invalid update fields");
        }
        const updatedUser = await this.userRepository.updateUser(userId, updateData);
        return updatedUser;
    }
}
exports.UserService = UserService;
//# sourceMappingURL=UserService.js.map