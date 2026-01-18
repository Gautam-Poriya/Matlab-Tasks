const ApiError=require("../utils/ApiError")
const notFound = (req, res, next) => {
    throw new ApiError(404, `Not Found - ${req.originalUrl}`);
}

module.exports = notFound;