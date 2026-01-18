const jwt = require("jsonwebtoken");
const prisma = require("../prisma");
const ApiError = require("../utils/ApiError");
const catchAsync = require("../utils/catchAsync");
const { findeUserById } = require("../Service/user.service");
const authentication = (role)=>catchAsync(async (req, res, next) => {
  const authHeader = req.headers.authorization;
  console.log(`Header Data:`, authHeader);
  const token = authHeader.split(" ")[1];
  console.log(`The Token is:`, token);
  if (!token) {
    return res.status(400).json({
      message: "User is Not Authorized!",
      success: false,
    });
  }
  const decodedToken = jwt.verify(token, process.env.DEFAULT_SECRET_KEY);
  if (!decodedToken) {
    return res.status(400).json({
      message: "Wrong Credential!",
      success: false,
    });
  }
  console.log(`Deocded Token Data is:`, decodedToken);
  const userInfo = await findeUserById(decodedToken.getId.id);
  if (!userInfo) {
    return res.status(200).json({
      success: "true",
      message: "User Is AUthorized",
      userInfo,
    });
  }
  req.user = userInfo
  console.log(`req.user:`,res.user)
  // req.body.userId=req.user.id
  if(role !== userInfo.role) {
    return next(new ApiError(403, "User is Not Valid"))
  }
  console.log(`User Info:`, req.user);
  

  next();
});

const auth = (role) => (req, res, next) => {
  const { role:userRole } = req.user
  if(role !== userRole) {
    return next(new ApiError(403, "bjn"))
  }
  next()

}


module.exports = {
  authentication,
  auth
};
