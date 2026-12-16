import { body } from "express-validator";
import validate from "./validate.js";

export const createBaggageValidator = [
    body('name')
        .notEmpty()
        .withMessage("Name can not be empty")
        .isString()
        .withMessage("Name must be a string")
        .isLength({min:3})
        .withMessage("Must be atleast 3 characters")
        .trim()
        .escape(),
    body('packed')
        .optional()
        .isBoolean()
        .withMessage("Must be either true or false"),
    validate
]

export const updateBaggageValidator = [
    body('name')
        .optional()
        .isString()
        .withMessage("Name must be a string")
        .isLength({min:3})
        .withMessage("Must be atleast 3 characters")
        .trim()
        .escape(),
    body('packed')
        .optional()
        .isBoolean()
        .withMessage("Must be either true or false"),
    validate
]