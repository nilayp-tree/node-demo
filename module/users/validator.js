import Joi from 'joi';

class UserValidator {
  static register() {
    return async (req, res, next) => {
      req.schema = Joi.object({
        name: Joi.string().min(3).max(30).required().messages({
          'string.empty': 'Name is required',
          'string.min': 'Name must be at least 3 characters',
          'string.max': 'Name must be less than or equal to 30 characters',
        }),
        email: Joi.string()
          .email({ tlds: { allow: ['com', 'org', 'net', 'in'] } })
          .required()
          .messages({
            'string.empty': 'Email is required',
            'string.email': 'Invalid email format',
          }),
        age: Joi.number().integer().min(0).max(120).required().messages({
          'number.empty': 'Age is required',
          'number.min': 'Age must be a positive integer',
          'number.max': 'Age must be less than or equal to 120',
        }),
      });
      next();
    };
  }

  static login() {
    return async (req, res, next) => {
      req.schema = Joi.object({
        name: Joi.string().min(3).max(30).required().messages({
          'string.empty': 'Name is required',
          'string.min': 'Name must be at least 3 characters',
          'string.max': 'Name must be less than or equal to 30 characters',
        }),
        email: Joi.string()
          .email({ tlds: { allow: ['com', 'org', 'net', 'in'] } })
          .required()
          .messages({
            'string.empty': 'Email is required',
            'string.email': 'Invalid email format',
          }),
      });
      next();
    };
  }

  static updateUser() {
    return async (req, res, next) => {
      req.schema = Joi.object({
        name: Joi.string().min(3).max(30).messages({
          'string.min': 'Name must be at least 3 characters',
          'string.max': 'Name must be less than or equal to 30 characters',
        }),
        email: Joi.string()
          .email({ tlds: { allow: ['com', 'org', 'net', 'in'] } })
          .messages({
            'string.email': 'Invalid email format',
          }),
        age: Joi.number().integer().min(0).max(120).messages({
          'number.min': 'Age must be a positive integer',
          'number.max': 'Age must be less than or equal to 120',
        }),
      });
      next();
    };
  }
}

export default UserValidator;
