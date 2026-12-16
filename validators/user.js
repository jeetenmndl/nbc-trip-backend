import { body } from "express-validator";
import validate from "./validate.js";

export const createUserValidator = [
   body('name')
        .notEmpty()
        .withMessage("Name cannot be empty")
        .isAlpha()
        .withMessage("Name must contain only alphabets")
        .trim()
        .escape(),
    body('email')
        .notEmpty()
        .withMessage("Email cannot be empty")
        .isEmail()
        .withMessage("Invalid email format")
        .trim(),
    body('address')
        .optional()
        .isAlphanumeric()
        .withMessage("Address must contain only alphanumeric characters")
        .trim()
        .escape(),
    body('password')
        .notEmpty()
        .withMessage("Password cannot be empty")
        .isLength({ min: 8 })
        .withMessage("Password must be at least 8 characters long"),
    validate
]

export const updateUserValidator = [
   body('name')
        .optional()
        .isAlpha()
        .withMessage("Name must contain only alphabets")
        .trim()
        .escape(),
    body('email')
        .optional()
        .isEmail()
        .withMessage("Invalid email format")
        .trim(),
    body('address')
        .optional()
        .isAlphanumeric()
        .withMessage("Address must contain only alphanumeric characters")
        .trim()
        .escape(),
    body('password')
        .optional()
        .isLength({ min: 8 })
        .withMessage("Password must be at least 8 characters long"),
    validate
]