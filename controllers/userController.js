// bcrypt got issue on my laptop. Instead used bcryptjs
const bcrypt = require("bcryptjs");
var jwt = require("jsonwebtoken");
const User = require("../models/userModel");

// public
const userRegister = async (req, res) => {
  const { username, email, password } = req.body;
  if (!username || !email || !password) {
    res.status(400).json({ message: "All fields are required!" });
  }
  const userExist = await User.findOne({ email });
  if (userExist) {
    return res.status(400).json({ message: "User already registered!" });
  }

  const salt = bcrypt.genSaltSync(10);
  hashedPassword = bcrypt.hashSync(password, salt);

  const user = await User.create({ username, email, password: hashedPassword });
  res.status(201).json(user);
};

// public
const userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "All fields are required!" });
    }
    const user = await User.findOne({ email });
    if (user && bcrypt.compareSync(password, user.password)) {
      const accessToken = jwt.sign(
        {
          user: {
            username: user.username,
            email: user.email,
            id: user.id,
          },
        },
        process.env.JWT_SECRET,
        { expiresIn: "1m" }
      );
      return res.status(200).json({ accessToken });
    }
    return res.status(400).json({ message: "Email or Password is incorrect!" });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// private
const userProfile = async (req, res) => {
  res.json({ message: "Current user info", data: req.user });
};

module.exports = { userRegister, userLogin, userProfile };
