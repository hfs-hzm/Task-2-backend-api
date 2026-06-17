/**
 * Standardised API response helpers
 * Always respond with a consistent shape:
 *   { success, message, data?, meta?, errors? }
 */

const sendSuccess = (res, data = null, message = "OK", statusCode = 200, meta = null) => {
  const payload = { success: true, message };
  if (data !== null) payload.data = data;
  if (meta !== null) payload.meta = meta;
  return res.status(statusCode).json(payload);
};

const sendCreated = (res, data, message = "Resource created successfully") => {
  return sendSuccess(res, data, message, 201);
};

const sendNoContent = (res) => {
  return res.status(204).send();
};

const sendError = (res, message = "Something went wrong", statusCode = 500, errors = null) => {
  const payload = { success: false, message };
  if (errors) payload.errors = errors;
  return res.status(statusCode).json(payload);
};

const sendBadRequest = (res, message = "Bad request", errors = null) => {
  return sendError(res, message, 400, errors);
};

const sendUnauthorized = (res, message = "Unauthorized") => {
  return sendError(res, message, 401);
};

const sendForbidden = (res, message = "Forbidden") => {
  return sendError(res, message, 403);
};

const sendNotFound = (res, resource = "Resource") => {
  return sendError(res, `${resource} not found`, 404);
};

module.exports = {
  sendSuccess,
  sendCreated,
  sendNoContent,
  sendError,
  sendBadRequest,
  sendUnauthorized,
  sendForbidden,
  sendNotFound,
};
