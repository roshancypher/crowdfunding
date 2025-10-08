"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DocumentType = exports.KycStatus = exports.UserRoles = void 0;
var UserRoles;
(function (UserRoles) {
    UserRoles["SUPER_ADMIN"] = "super_admin";
    UserRoles["ADMIN"] = "admin";
    UserRoles["FUND_SEEKER"] = "fund_seeker";
    UserRoles["DONOR"] = "donor";
    UserRoles["ANONYMOUS"] = "anonymous";
    UserRoles["ORGANIZATION"] = "organization";
    UserRoles["CUSTOM_ROLE"] = "custom_role";
})(UserRoles || (exports.UserRoles = UserRoles = {}));
var KycStatus;
(function (KycStatus) {
    KycStatus["PENDING"] = "pending";
    KycStatus["APPROVED"] = "approved";
    KycStatus["REJECTED"] = "rejected";
})(KycStatus || (exports.KycStatus = KycStatus = {}));
var DocumentType;
(function (DocumentType) {
    DocumentType["PASSPORT"] = "passport";
    DocumentType["DRIVING_LICENSE"] = "driving_license";
    DocumentType["NATIONAL_ID"] = "national_id";
    DocumentType["VOTER_ID"] = "voter_id";
    DocumentType["CITIZENSHIP"] = "citizenship";
    DocumentType["OTHER"] = "other";
})(DocumentType || (exports.DocumentType = DocumentType = {}));
//# sourceMappingURL=UserEntity.js.map