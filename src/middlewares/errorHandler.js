const errorHandler = (err, req, res, next) => {
    const { statusCode = 500, message = "Internal Server Error" } = err;
    console.log(err)
    res.status(statusCode).json({
        success: false,
        message,
        // stack: process.env.NODE_ENV === "production" ? null : err.stack,
    });
}

module.exports = errorHandler;