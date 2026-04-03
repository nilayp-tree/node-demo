export const successResponse = ({
  res,
  message = 'Request successful',
  statusCode = 200,
  data = null,
  meta = null,
}) => {
  return res.status(statusCode).json({
    success: true,
    message,
    ...(data && { data }),
    ...(meta && { meta }),
  });
};

export const errorResponse = ({
  res,
  message = 'Something went wrong',
  statusCode = 500,
  errors = null,
}) => {
  return res.status(statusCode).json({
    success: false,
    statusCode,
    message,
    ...(errors && { errors }),
  });
};
