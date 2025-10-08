import { Document, Schema, model } from "mongoose";
import { User, UserRoles } from "../../../modules/user/UserEntity";

export interface IUser extends Document, Omit<User, "id"> {}
///ADDRESS SCHEMA
export const addressSchema = new Schema({
  country: { type: String, required: true },
  city: { type: String, required: true },
  state: { type: String, required: true },
  municipalityOrVDC: { type: String, required: true },
  ward: { type: String, required: true },
  tole: { type: String, required: true },
});
///KYC DETAILS SCHEMA
export const kycDetailsSchema = new Schema({
  verified: { type: String, required: true },
  dateOfBirthAD: { type: Date, required: true },
  dateOfBirthBS: { type: String, required: true },
  fatherName: { type: String, required: true },
  motherName: { type: String, required: true },
  grandFatherName: { type: String, required: true },
  maritalStatus: { type: String, required: true },
  occupation: { type: String, required: true },
  permanentAddress: addressSchema,
  temporaryAddress: addressSchema,
  documentType: { type: String, required: true },
  documentNumber: { type: String, required: true },
  documentFront: { type: String, required: true },
  country: { type: String, required: true },
  documentBack: { type: String, required: true },

  verifiedBy: { type: String, required: true },
  verifiedAt: { type: Date, required: true },
  updatedAt: { type: Date, required: true },
});
///SOCIAL MEDIA OAUTH SCHEMA
export const socialMediaOauthSchema = new Schema({
  facebook: { type: String },
  twitter: { type: String },
  linkedin: { type: String },
  google: { type: String },
});
///ORGANIZATION DETAILS SCHEMA
export const organizationDetailsSchema = new Schema({
  legalStatus: { type: String },
  organizationAddress: { type: String },
  organizationEmail: { type: String },
  organizationPhone: { type: String },
  position: { type: String },
  organizationType: { type: String },
  organizationName: { type: String },
  registrationNumber: { type: String },
});

///USER SCHEMA
export const UserSchema = new Schema<IUser>({
  firstName: { type: String, required: true },
  middleName: { type: String },
  lastName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: {
    type: [
      {
        type: String,
        enum: UserRoles, // Restrict to enum values
      },
    ],
    required: true,
    default: [UserRoles.ANONYMOUS, UserRoles.DONOR], // Default role for new users
  },
  kyc: { type: kycDetailsSchema, required: false },

  socialMediaOauth: { type: socialMediaOauthSchema, required: false },
  organizationDetails: { type: organizationDetailsSchema, required: false },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});
export const UserModel = model<IUser>("User", UserSchema);
