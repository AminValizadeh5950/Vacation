const JWT = require('jsonwebtoken')
const User = require('../models/user')

const protect = async (req, res, next) => {
    console.log("AUTH HEADER:", req.headers.authorization)
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try{
            token = req.headers.authorization.split(' ')[1]
            const decoded = JWT.verify(token, process.env.JWT_SECRET)

            req.user = await User.findById(decoded.user.id).select('-password')
            next()

        } catch (error) {
            console.error("Token varification failed: ", error)
            res.status(401).json({message: "not authorized, token failed"})

        }
    } else {
        res.status(401).json({message: "not authorized, no token provided."})
    }
}

const admin = (req, res, next) => {
    if (req.user && req.user.role === "admin") {
        next()
    } else {
        res.status(403).json({message: "user is not authorized as an admin."})
    }
}

module.exports = {protect, admin}