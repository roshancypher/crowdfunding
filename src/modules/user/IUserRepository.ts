import { User } from "./UserEntity";

export interface IUserRepository {
  createUser(user: Partial<User>): Promise<User>;
  findById(userId: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  updateUser(userId: string, updateData: Partial<User>): Promise<User | null>;
  deleteUser(userId: string): Promise<User | null>;
  findByPhone(phone: string): Promise<User | null>;
}
