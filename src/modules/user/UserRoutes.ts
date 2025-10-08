import { Request, Response, NextFunction, Router } from "express";
import { body, validationResult } from "express-validator/";
import UserController from "./UserController";


const router = Router();
const userController = new UserController(); // Single instance

// Validation middleware
const validateCreateUser = [
  body("firstName")
    .trim()
    .notEmpty()
    .withMessage("First name is required")
    .isAlpha()
    .withMessage("First name must contain only letters"),

  body("lastName")
    .trim()
    .notEmpty()
    .withMessage("Last name is required")
    .isAlpha()
    .withMessage("Last name must contain only letters"),

  body("email")
    .trim()
    .normalizeEmail()
    .isEmail()
    .withMessage("Invalid email format"),

  body("phone")
    .trim()
    .matches(/^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]*$/)
    .withMessage("Invalid phone number format"),

  body("password")
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 characters")
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).*$/)
    .withMessage("Password must contain uppercase, lowercase, and number"),

  body("roles")
    .optional()
    .isArray()
    .withMessage("Roles must be an array")
    .custom((roles: string[]) =>
      roles.every((role) => Object.values(UserRole).includes(role as UserRole))
    )
    .withMessage("Invalid role provided"),

  body("kyc").optional().isObject().withMessage("Invalid KYC details"),

  body("socialMediaOauth")
    .optional()
    .isObject()
    .withMessage("Invalid social media details"),

  body("organizationDetails")
    .optional()
    .isObject()
    .withMessage("Invalid organization details"),

  // Validation error handler
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
];

// Improved routes
router.post("/users", validateCreateUser, userController.createUser);
router.patch(
  "/users/:id",
  [
    body("email").optional().isEmail(),
    body("phone").optional().isMobilePhone("any"),
    // Add other update validations
    (req: Request, res: Response, next: NextFunction) => {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }
      next();
    },
  ],
  userController.updateUser
);

export default router;
