class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

function notFound(req, res, next) {
  next(new AppError(`Route not found: ${req.originalUrl}`, 404));
}

function errorHandler(err, req, res, next) {
  const error = { ...err };

  error.message = err.message;
  error.statusCode = err.statusCode || 500;

  if (err.name === 'CastError') {
    error.statusCode = 400;
    error.message = `Invalid ${err.path}: ${err.value}`;
  }

  if (err.code === 11000) {
    error.statusCode = 409;
    const field = Object.keys(err.keyValue || {})[0] || 'field';
    error.message = `${field} already exists`;
  }

  res.status(error.statusCode).json({
    success: false,
    message: error.message || 'Server error'
  });
}

module.exports = { AppError, notFound, errorHandler };