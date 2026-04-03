import { errorResponse } from '../utils/response.js';

export default function validateBody(req, res, next) {
  if (!req.schema) return next();

  const { error, value } = req.schema.validate(req.body, {
    abortEarly: false,
    convert: true,
  });

  if (error) {
    return errorResponse({
      res,
      message: error.details.map((e) => e.message.replace(/['"]/g, '')).join(', '),
      statusCode: 400,
    });
  }

  req.body = value;
  next();
}
