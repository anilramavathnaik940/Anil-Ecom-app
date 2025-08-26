import  User from "../models/userModel.js";
import bcrypt from 'bcryptjs';
import jwt from "jsonwebtoken";


export const getAllUser = async(req, res) => {
    let user;

    try {
        user = await User.find();
    } catch (error) {
        return console.log(error)
    }

    if(!user) {
        return res.status(500).json({message:'No User is found '})
    }

    return res.status(200).json({user, message:'Users collection...'})
}


export const userRegister = async(req, res) => {
    const{name, email, password} = req.body;
    let user;
    try {
        user = await User.findOne({email});
    } catch (error) {
        return console.log(error)
    }

    if(user) {
        return res.status(400).json({message:'Email is already exists'})
    }

   //let salt= bcrypt.genSaltSync(10);

    let hashPass = await bcrypt.hash(password, 10);

    const userData = new User({name, email, password:hashPass});

    try{
        await userData.save();
    } catch(err) {
        console.log(err)
    }

    return res.status(201).json({
        userData,
        message: "User is registration is successfull"
    })
}

export const userLogin = async(req, res) => {
    const {email} = req.body;

    let loginuser;

    try {
        loginuser = await User.findOne({email});
    } catch (error) {
       console.log(error) 
    }

    if(!loginuser) {
        return res.status(404).json({mesage: 'User is not registered with this mail...'})
    }

    let compare =  bcrypt.compareSync(req.body.password, loginuser.password);

    if(!compare) {
        return res.status(500).json({message:'Wrong password...'})
    }

    const token = jwt.sign({id:loginuser._id}, 'secret' );

    // if(compare) {
    //     const token = jwt.sign({id:loginuser._id }, 'secret');
    //     res.json({'token': token, userId: loginuser._id})
    // }else {
    //     res.status(400).json({message:'Wrong details'})
    // }

    res.cookie('token', token, {expiresIn: 3 * 24 * 60 * 60}).json({user:loginuser, userId:loginuser._id})

    //return res.status(200).json({user:loginuser,token, userId: loginuser._id, message: 'Login is Successfull...'})
}

// export const profile = async(req, res) => {
//     const token = req.headers.authorization;
        
//         if(!token) {
//             return res.json({status: false, message:"No token is found"})
//         }

//      jwt.verify(token, 'secret', async(err, data) => {
//         if(err) {
//             return res.json({status: false, message:"Token error"})
//         }
//         // else{
//         //     const user = await User.findById(data._id);
//         //     if(user) {
//         //         res.json({status:true, user: user.name})
//         //     }
//         //     else {
//         //         return res.json({status:false, message:"Userid is not getting"})
//         //     }
//         // }
        
//         res.josn(data)
//      })

// }

export const verifyToken = async(req, res, next)=> {
    const authtoken = req.headers.authorization;

    if(authtoken) {
        jwt.verify(authtoken, 'secret', (err) => {
            if(err) {
                return res.sendStatus(403)
            }
            next()
        })
    }

    res.sendStatus(401)
}