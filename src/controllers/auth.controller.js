const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");

async function registerUser(req, res) {
  const { username, email, password } = req.body;

  const user = await userModel.create({
    username,
    email,
    password,
  });

  const isUserCreated = await userModel.findOne({
    email: email,
  });
  console.log(isUserCreated);

  // if (isUserCreated) {
  //   return res.status(400).json({
  //     message: "User already exists",
  //   });
  // }

  const token = jwt.sign(
    {
      id: user._id,
    },
    process.env.JWT_SECRET,
  );

  res.cookie("token", token);

  res.status(201).json({
    message: "User created successfully",
    // token: token,
    user: user,
  });
}

module.exports = { registerUser };
