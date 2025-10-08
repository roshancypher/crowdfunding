import UserRepository from "./UserRepository";
import bcrypt from "bcrypt";
import mongoose from "mongoose";
import { User, UserRoles } from "./UserEntity";

export class UserService {
  private userRepository: UserRepository;
  constructor() {
    this.userRepository = new UserRepository();
  }

  async createUser(userData: Partial<User>): Promise<User> {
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
    const passwordHash = await bcrypt.hash(password!, 10);

    // Ensure roles are valid and set default role if missing
    const validRoles = role?.length
      ? role
      : [UserRoles.ANONYMOUS, UserRoles.DONOR];

    // Create user in the database
    return this.userRepository.createUser({
      ...userData,
      password,
      role: validRoles,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }

  async updateUser(
    userId: string,
    updateData: Partial<User>
  ): Promise<User | null> {
    if (!mongoose.Types.ObjectId.isValid(userId)) {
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
    const isValidUpdate = updateFields.every((field) =>
      allowedFields.includes(field)
    );
    if (!isValidUpdate) {
      throw new Error("Invalid update fields");
    }
    const updatedUser = await this.userRepository.updateUser(
      userId,
      updateData
    );
    return updatedUser;
  }
}
