import jwt from 'jsonwebtoken'



export const authMiddleware = (req,res,next)=>{
   try{
    // Get token from request headers
    
    const token = req.headers.authorization;     // Frontend sends token in Authorization header as:
                                                  // Bearer <token>

    // Check whether token exists
    if(!token){
       return res.status(401).json({
            message:'No token Provided'
        })
    }
    // Remove Bearer from token
    const tokenValue = token.split(" ")[1];

    //Verify jwt token
    const decoded = jwt.verify(
        tokenValue,
        process.env.JWT_SECRET
    )
     // Store logged-in user information in request object
    req.user = decoded;     // This allows controllers to access user details using req.user
    next()

   }catch(error){
    return res.status(401).json({
        message:'Invalid Token'
    })
   }
}

