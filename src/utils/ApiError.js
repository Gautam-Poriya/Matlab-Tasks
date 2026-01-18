class ApiError extends Error {
    constructor(statusCode, message) {
        super(message);
        this.statusCode = statusCode;
        this.message = message;
        this.success = false;
        // this.stack = stack;
        Error.captureStackTrace(this, this.constructor);
    }
}
module.exports = ApiError;