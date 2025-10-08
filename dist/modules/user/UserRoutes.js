"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const express_validator_1 = require("express-validator/");
const UserController_1 = __importDefault(require("./UserController"));
const router = (0, express_1.Router)();
const userController = new UserController_1.default(); // Single instance
// Validation middleware
const validateCreateUser = [
    (0, express_validator_1.body)("firstName")
        .trim()
        .notEmpty()
        .withMessage("First name is required")
        .isAlpha()
        .withMessage("First name must contain only letters"),
    (0, express_validator_1.body)("lastName")
        .trim()
        .notEmpty()
        .withMessage("Last name is required")
        .isAlpha()
        .withMessage("Last name must contain only letters"),
    (0, express_validator_1.body)("email")
        .trim()
        .normalizeEmail()
        .isEmail()
        .withMessage("Invalid email format"),
    (0, express_validator_1.body)("phone")
        .trim()
        .matches(/^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]*$/)
        .withMessage("Invalid phone number format"),
    (0, express_validator_1.body)("password")
        .isLength({ min: 8 })
        .withMessage("Password must be at least 8 characters")
        .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).*$/)
        .withMessage("Password must contain uppercase, lowercase, and number"),
    (0, express_validator_1.body)("roles")
        .optional()
        .isArray()
        .withMessage("Roles must be an array")
        .custom((roles) => roles.every((role) => Object.values(UserRole).includes(role)))
        .withMessage("Invalid role provided"),
    (0, express_validator_1.body)("kyc").optional().isObject().withMessage("Invalid KYC details"),
    (0, express_validator_1.body)("socialMediaOauth")
        .optional()
        .isObject()
        .withMessage("Invalid social media details"),
    (0, express_validator_1.body)("organizationDetails")
        .optional()
        .isObject()
        .withMessage("Invalid organization details"),
    // Validation error handler
    (req, res, next) => {
        const errors = (0, express_validator_1.validationResult)(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        next();
    },
];
// Improved routes
router.post("/users", validateCreateUser, userController.createUser);
router.patch("/users/:id", [
    (0, express_validator_1.body)("email").optional().isEmail(),
    (0, express_validator_1.body)("phone").optional().isMobilePhone("any"),
    // Add other update validations
    (req, res, next) => {
        const errors = (0, express_validator_1.validationResult)(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        next();
    },
], userController.updateUser);
exports.default = router;
//# sourceMappingURL=UserRoutes.js.map