const users = require('../models/userSchema')
const jwt = require('jsonwebtoken')
exports.registeruser = async(req, res)=>{
    console.log('inside register function');
    console.log(req.body);
    
        const {name,email,password} = req.body
        console.log(name,email,password);
        
    try {

            const existingUser = await(users.findOne({ email: email}))
    if (existingUser) {
        
        res.status(409).json("Already exist,please login ")
    }else {
        console.log("user not found");
        const newUser = new users({
             name :name ,
              email :email ,
              password : password ,
              createdat:"" ,
               role :"",

        })
      await newUser.save()
      res.status(201).json(`${name} Registered successfully`)
        
    }

        
    } catch (error) {

         res.status(401).json('Register request failed due to', error)
        
    }


    
}

// login
exports.loginuser = async(req,res)=>{

                  const { email, password } = req.body

            console.log('inside login user ', email,password);

    try {
        const exisistingUser = await  users.findOne({email:email , password:password})
        if(exisistingUser){
                    const token = jwt.sign({userId:exisistingUser._id},'superSearchkey')
        console.log('token:',token);

res.status(201).json({
    user_data : exisistingUser,
    jwtToken : token
})            
        }
        else{
res.status(406).json('Login failed due to invalid email,password')            
            
        }
        


        
    } catch (error) {
        res.status(401).json('something happened')
        
    }
    
}
