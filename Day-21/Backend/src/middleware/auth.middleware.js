const jwt = require('jsonwebtoken')


async function identifyUser(req,res,next){
     const token = req.cookies.token
        
        if(!token){
            return res.status(401).json({
                message : "token not provided , Unauthorised access"
            })
        }
        
        let decode = null;
        try{
            decode = jwt.verify(token,process.env.JWT_SECERT)
        } catch(err){
             return res.status(401).json({
                message : "user not authorised"
            })
        }

        req.user = decode
           next() 
}

module.exports = identifyUser