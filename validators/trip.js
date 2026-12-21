import { body } from "express-validator";
import validate from "./validate.js";

export const createTripValidator = [
    body('title')
        .notEmpty()
        .withMessage("Title can not be empty.")
        .isString()
        .withMessage("Title must be a string")
        .trim()
        .escape(),
    body('description')
        .notEmpty()
        .withMessage("Description can not be empty.")
        .isString()
        .withMessage("Description must be a string")
        .trim()
        .escape(),
    body('startDate')
        .notEmpty()
        .withMessage("Start date can not be empty")
        .isDate()
        .withMessage("Must be a date"),
    body('endDate')
        .notEmpty()
        .withMessage("End date can not be empty")
        .isDate()
        .withMessage("Must be a date"),
    body('destinations')
        .notEmpty()
        .withMessage("Destination can not be empty")
        .isArray()
        .withMessage("Destination must be an array"),
    validate
]

export const updateTripValidator = [
    body('title')
       .optional()
        .isString()
        .withMessage("Title must be a string")
        .trim()
        .escape(),
    body('description')
        .optional()
        .isString()
        .withMessage("Description must be a string")
        .trim()
        .escape(),
    body('startDate')
        .optional()
        .isDate()
        .withMessage("Must be a date"),
    body('endDate')
        .optional()
        .isDate()
        .withMessage("Must be a date"),
    body('destinations')
        .optional()
        .isArray()
        .withMessage("Destination must be an array"),
    validate
]