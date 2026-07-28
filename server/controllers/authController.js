import User from "../models/User.js";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'


export const register = async(req,res)=>{
       try{
             console.log(req.body);

         const {name,email,password} = req.body;

         if(!name ||!email || !password){
              return res.status(400).json({
                     message:'Please fill all fields'
              })
         }
         
         const existingUser = await User.findOne({email})
         console.log("Existing user:", existingUser)
         
         //Check for existing user
         if(existingUser){
             return res.status(400).json({
              message:'User Already exists'
             })
         }

         //Set Hash password
         const hashedPassword = await bcrypt.hash(password,10)

         //Save user in MongoDB
const user = await User.create({
   name,
   email,
   password: hashedPassword
})


const token = jwt.sign(
  {
    id:user._id,
    email:user.email
  },
  process.env.JWT_SECRET,
  {
    expiresIn:'1d'
  }
)


res.status(201).json({
   message:'Registration successful',
   token,
   user:{
      id:user._id,
      name:user.name,
      email:user.email
   }
})

}catch(error){
          res.status(500).json({
              message: error.message
          })
       }
}

export const login = async(req,res)=>{
    try{
      const {email,password} = req.body;

      // Check if email and password are provided
      if(!email || !password){
        return res.status(400).json({
            message: 'Please fill the fields'
        })
      }

      // Find user email in mongoDB
      const user = await User.findOne({ email })

      // If user doesnt exist
      if(!user){
        return res.status(400).json({
            message:'Invalid email or password'
        })
      }

    // Compare entered password with hashed password in database

     const checkPassword = await bcrypt.compare(
        password,
        user.password
     )

       // If password is incorrect
        if(!checkPassword){
            return res.status(400).json({
                message:"Invalid email or password"
            })
        }

        // create jwt token

        const token = jwt.sign(
            {    
                id: user._id,
                email:user.email
            },
            process.env.JWT_SECRET,
            {
                expiresIn:'1d'
            }
        )

        res.status(200).json({
            message:'Login Success',
            token,
            user:{
                id:user._id,
                name:user.name,
                email:user.email
            }
        })

    }catch(error){
        res.status(500).json({
            message: error.message
        })
    }
}


// Edit profile
export const updateProfile = async(req,res)=>{

  try{

    const {name,email}=req.body;


    const updatedUser = await User.findByIdAndUpdate(
      req.user.id,
      {
        name,
        email
      },
      {
        new:true
      }
    );


    res.status(200).json({

      message:"Profile updated successfully",

      user:{
        id:updatedUser._id,
        name:updatedUser.name,
        email:updatedUser.email
      }

    });


  }catch(error){

    res.status(500).json({
      message:error.message
    })

  }

}