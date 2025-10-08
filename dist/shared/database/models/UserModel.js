"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserModel = exports.UserSchema = exports.organizationDetailsSchema = exports.socialMediaOauthSchema = exports.kycDetailsSchema = exports.addressSchema = void 0;
const mongoose_1 = require("mongoose");
const UserEntity_1 = require("../../../modules/user/UserEntity");
///ADDRESS SCHEMA
exports.addressSchema = new mongoose_1.Schema({
    country: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    municipalityOrVDC: { type: String, required: true },
    ward: { type: String, required: true },
    tole: { type: String, required: true },
});
///KYC DETAILS SCHEMA
exports.kycDetailsSchema = new mongoose_1.Schema({
    verified: { type: String, required: true },
    dateOfBirthAD: { type: Date, required: true },
    dateOfBirthBS: { type: String, required: true },
    fatherName: { type: String, required: true },
    motherName: { type: String, required: true },
    grandFatherName: { type: String, required: true },
    maritalStatus: { type: String, required: true },
    occupation: { type: String, required: true },
    permanentAddress: exports.addressSchema,
    temporaryAddress: exports.addressSchema,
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
exports.socialMediaOauthSchema = new mongoose_1.Schema({
    facebook: { type: String },
    twitter: { type: String },
    linkedin: { type: String },
    google: { type: String },
});
///ORGANIZATION DETAILS SCHEMA
exports.organizationDetailsSchema = new mongoose_1.Schema({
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
exports.UserSchema = new mongoose_1.Schema({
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
                enum: UserEntity_1.UserRoles, // Restrict to enum values
            },
        ],
        required: true,
        default: [UserEntity_1.UserRoles.ANONYMOUS, UserEntity_1.UserRoles.DONOR], // Default role for new users
    },
    kyc: { type: exports.kycDetailsSchema, required: false },
    socialMediaOauth: { type: exports.socialMediaOauthSchema, required: false },
    organizationDetails: { type: exports.organizationDetailsSchema, required: false },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
});
exports.UserModel = (0, mongoose_1.model)("User", exports.UserSchema);
//# sourceMappingURL=UserModel.js.map