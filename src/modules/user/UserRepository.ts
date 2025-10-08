import { IUserRepository } from "./IUserRepository";
import { User } from "./UserEntity";
import { UserModel } from "../../shared/database/models/UserModel";

export default class UserRepository implements IUserRepository {
  async createUser(User: Partial<User>): Promise<User> {
    const newUser = await UserModel.create(User);
    return newUser;
  }

  async findById(userId: string): Promise<User | null> {
    const user = await UserModel.findById(userId);
    return user;
  }

  async findByEmail(email: string): Promise<User | null> {
    const user = await UserModel.findOne({ email });
    return user;
  }
  async findByPhone(phone: string): Promise<User | null> {
    const user = await UserModel.findOne({ phone });
    return user;
  }
  async updateUser(
    userId: string,
    updateData: Partial<User>
  ): Promise<User | null> {
    const updatedUser = await UserModel.findByIdAndUpdate(userId, updateData, {
      new: true,
      lean: true,
    });
    return updatedUser;
  }
  async deleteUser(userId: string): Promise<User | null> {
    const deletedUser = await UserModel.findByIdAndDelete(userId);
    return deletedUser;
  }
}
