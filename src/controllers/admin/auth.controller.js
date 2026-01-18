const Joi = require("joi");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { getAllUsers, getAllTodo } = require("../../Service/admin.service");
const { isUserExisted, createUser } = require("../../Service/user.service");
const catchAsync = require("../../utils/catchAsync");
const generateToken = (getId) => {
  return jwt.sign({ getId }, process.env.DEFAULT_SECRET_KEY, {
    expiresIn: 3 * 24 * 60 * 60,
  });
};
const registerAdmin = catchAsync(async (req, res, next) => {
  const { name, email, password } = req.body;
  const isExistedUser = await isUserExisted(email);
  if (isExistedUser) {
    throw new ApiError(422, "User with This Email Already Exists");
   
  } else {
    const hashedPassword = await bcrypt.hash(password, 12);
    req.body.hashedPassword=hashedPassword;
    req.body.role="admin"
    console.log(`Req.body in register Admin:`,req.body)
    const newlyCreatedUser = await createUser(req.body);
    console.log(`New Created User`, newlyCreatedUser);

    const token = generateToken(newlyCreatedUser);
    console.log(`Token:`, token);

    res.status(201).json({
      success: "true",
      message: "User registered successfully",
      userData: {
        name: newlyCreatedUser.name,
        email: newlyCreatedUser.email,
        _id: newlyCreatedUser.id,
        token: token,
      },
    });
  }
});

const loginAdmin = catchAsync(async (req, res, next) => {
  const { email, password } = req.body;
  const isExistedUser = await isUserExisted(email);
  console.log(`Is Existed User:`, isExistedUser);
  if (!isExistedUser) {
     throw new ApiError(404, "User with This Email Not Exists");
   
  
  } else {
    const validPassword = await bcrypt.compare(
      password,
      isExistedUser.password
    );
    if (!validPassword) {
       throw new ApiError(401, "Invalide Credential");
      
    }
    const token = generateToken(isExistedUser);
    console.log(`Token:`, token);

    res.status(201).json({
      success: "true",
      message: "User Login successfully",
      userData: {
        name: isExistedUser.name,
        email: isExistedUser.email,
        _id: isExistedUser.id,
        token: token,
      },
    });
  }
});

module.exports = {
  registerAdmin,
  loginAdmin,
};
