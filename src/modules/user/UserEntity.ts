export enum UserRoles {
  SUPER_ADMIN = "super_admin",
  ADMIN = "admin",
  FUND_SEEKER = "fund_seeker",
  DONOR = "donor",
  ANONYMOUS = "anonymous",
  ORGANIZATION = "organization",
  CUSTOM_ROLE = "custom_role",
}

export enum KycStatus {
  PENDING = "pending",
  APPROVED = "approved",
  REJECTED = "rejected",
}
export enum DocumentType {
  PASSPORT = "passport",
  DRIVING_LICENSE = "driving_license",
  NATIONAL_ID = "national_id",
  VOTER_ID = "voter_id",
  CITIZENSHIP = "citizenship",
  OTHER = "other",
}
export interface Address {
  country: string;
  city: string;
  state: string;
  municipalityOrVDC: string;
  ward: string;
  tole: string;
}
export interface KYCDetails {
  verified: KycStatus;
  dateOfBirthAD: Date;
  dateOfBirthBS: string;
  fatherName: string;
  motherName: string;
  grandFatherName: string;
  maritalStatus: string;
  occupation: string;
  permanentAddress: Address;
  temporaryAddress?: Address;
  documentType: DocumentType;
  documentNumber: string;
  documentFront: string;
  country: string;
  documentBack: string;
  verifiedBy: string;
  verifiedAt: Date;
  updatedAt: Date;
}
export interface SocialMediaOauth {
  facebook?: string;
  twitter?: string;
  linkedin?: string;
  google?: string;
}
export interface OrganizationDetails {
  legalStatus: string;
  organizationAddress: string;
  organizationEmail: string;
  organizationPhone: string;
  position: string;
  organizationType: string;
  organizationName: string;
  registrationNumber: string;
}

export interface User
  extends Address,
    KYCDetails,
    SocialMediaOauth,
    OrganizationDetails {
  id?: string;
  firstName: string;
  middleName?: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  role: UserRoles[];
  kyc?: KYCDetails;
  socialMediaOauth?: SocialMediaOauth;
  organizationDetails?: OrganizationDetails;
  createdAt: Date;
  updatedAt: Date;
}
