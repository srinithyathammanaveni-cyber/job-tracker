const { body, param, validationResult } = require("express-validator");
const { STATUSES } = require("../models/Application");

// Rules for creating an application (company and role are required)
const createRules = [
  body("company").trim().notEmpty().withMessage("Company is required").isLength({ max: 100 }),
  body("role").trim().notEmpty().withMessage("Role is required").isLength({ max: 100 }),
  body("status").optional().isIn(STATUSES).withMessage(`Status must be one of: ${STATUSES.join(", ")}`),
  body("jobUrl").optional({ checkFalsy: true }).isURL().withMessage("Job URL must be a valid URL"),
  body("appliedDate").optional({ checkFalsy: true }).isISO8601().withMessage("Applied date must be a valid date"),
  body("notes").optional().isLength({ max: 1000 }).withMessage("Notes must be under 1000 characters"),
];

// Rules for updating: same fields, but all optional
const updateRules = [
  body("company").optional().trim().notEmpty().withMessage("Company cannot be empty"),
  body("role").optional().trim().notEmpty().withMessage("Role cannot be empty"),
  body("status").optional().isIn(STATUSES).withMessage(`Status must be one of: ${STATUSES.join(", ")}`),
  body("jobUrl").optional({ checkFalsy: true }).isURL().withMessage("Job URL must be a valid URL"),
  body("appliedDate").optional({ checkFalsy: true }).isISO8601().withMessage("Applied date must be a valid date"),
];

const idRule = [param("id").isMongoId().withMessage("Invalid application id")];

// Runs after the rules: returns 400 with a list of errors if any rule failed
const handleValidation = (req, res, next) => {
  const result = validationResult(req);
  if (!result.isEmpty()) {
    return res.status(400).json({
      message: "Validation failed",
      errors: result.array().map((e) => ({ field: e.path, message: e.msg })),
    });
  }
  next();
};

module.exports = { createRules, updateRules, idRule, handleValidation };
