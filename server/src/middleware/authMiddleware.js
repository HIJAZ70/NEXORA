const jwt = require('jsonwebtoken');
const User = require('../models/User');
const protect = async (req,res,next)=>{
    try {
        let token;
        if (req.headers.authorization && 
            req.headers.authorization.startsWith('Bearer')

){
            token = req.headers.authorization.split(' ')[1];
}
if(!token){
    return res.status(401).json({
        success:false,
        message: 'Not authorized, no token provided'
    })
}
const decoded= jwt.verify(token, process.env.JWT_SECRET);
const user = await User.findById(decoded.id).select('-password');
if (!user){
    return res.status(401).json({
        success:false,
        message:'Not authorized user not found'
    })
}
if (user.isActive === false){
    return res.status(403).json({
success: false,
message:'Account is inactive'
})
        }

        req.user =user;
        next();

    } catch (error) {
        return res.status(401).json({
            success:false,
            message:'Not authorized invalid or expired token'
        })
        
    }
};
const authorizeRoles = (...roles)=>{
    return (req,res,next)=>{
        if (!req.user || !roles.includes(req.user.role)){
            return res.status(403).json({
                success:false,
            message: 'Access denied for your role'
            })
        }
        next();

    }
}
module.exports = { protect, authorizeRoles };