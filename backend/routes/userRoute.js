const express = require("express");
const JWT = require("jsonwebtoken");
const User = require("../models/user");
const {protect} = require("../middleware/authmiddleware")

const router = express.Router();

// user register route
// path: api/users/register
router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  try {
    // Registration loginc
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ message: "user already exists." });
    user = new User({ name, email, password });
    await user.save();

    // create JWT payload
    const payload = {user:{id: user._id, role: user.role}}

    // sign and return the tocken along the payload
    JWT.sign(payload, process.env.JWT_SECRET, {expiresIn: '40h'}, (err, token) => {
      if (err) throw err
      res.status(201).json({user:{
        id: user._id,
        name: user.name,
        email: user.email,
        password: user.password,
        role: user.role
      }, token})
    })

  } catch (error) {
    console.log(error);
    console.log(req.body);
    res.status(500).send("server error");
  }
});


// user login route
// path: api/users/login
router.post('/login', async (req, res) => {
  const {email, password} = req.body;

  try {
    // get the email and see if such a user exists
    let user = await User.findOne({ email })
    if (!user) return res.status(400).json({message: 'no such user'})

    // get the password and see if passwoerd is matched with the user
    const isMatch = await user.matchPassword(password)
    if (!isMatch) return res.status(400).json({message: 'password is not matched.'})
    
    // create a JWT payload
    const payload = {user: {id: user._id, role: user.role}}

    // sign and return the tocken along with user
    JWT.sign(payload, process.env.JWT_SECRET, {expiresIn: '40h'}, (err, token) => {
      if (err) throw err
      res.json({user: {
        id: user._id,
        name: user.name,
        password: user.password,
        email: user.email,
        role:user.role
      }, token})
    })
    
  } catch (error) {
    console.log(error)
    res.status(500).json({message: 'server error'})
  }
})

router.get('/profile',protect, async (req, res) => {
  res.json(req.user)
})


module.exports = router;
