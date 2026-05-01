// create signup controller for user registration

import User from "../models/user.model.js"
import bcrypt from "bcryptjs"
import genToken from "../utils/token.js"

export const signUp = async(req, res) => {
    try {
        const{fullname, email, password, mobile, role} = req.body

        // check if user already exists
        const user = await User.findOne({ email })
        if(user){
            return res.status(400).json({message: "User already exists."})
        }
        // validate password length
        if(password.length < 6){
            return res.status(400).json({message: "Password must be at least 6 characters long."})
        }

        // validate mobile number length
        if(mobile.length < 10){
            return res.status(400).json({message: "Mobile number must be at least 10 digits long."})
        }

        //Password hashing
        const hashedPassword = await bcrypt.hash(password, 10)

        // create new user
           user = await User.create({
            fullName,
            email,
            password: hashedPassword,
            mobile,
            role
           })

        // genToken fuction call 
        const token = await genToken(user._id) 
        
        // token ko cookies ke andar pass krna
        res.cookie("token", token,{
           secure : false,
           sameSite : "strict",
           maxAge : 7*24*60*60*1000, // 7 days
           httpOnly : true 
        })

        return res.status(201).json({user})

    } catch (error) {
        return res.status(500).json({message: `sign up error ${error}`})
    }
}

// create sign in controller for user login
export const signIn = async(req, res) => {
    try {
        const {email, password} = req.body
        const user = await User.findOne({email})

        // check if user does not exists
        if(!user){
            return res.status(400).json({message: "user does not exists!"})
        }

        // password matching
        const isMatch = await bcrypt.compare(password, user.password)
        if(!isMatch){
            return res.status(400).json({message: "Incorrect Password!"})
        }
        // genToken fuction call
        const token = await genToken(user._id)
        res.cookie("token", token, {
            secure : false,
            sameSite : "strict",
            maxAge : 7*24*60*60*1000, // 7 days
            httpOnly : true
        })

        return res.status(200).json(user)
    } catch (error) {
        return res.status(500).json({message: `Sign In Error ${error}`})
    }
}




// create sign out controller for user logout
export const signOut = async(req, res) => {
    try {
        res.clearCookie("token")
        return res.status(200).json({message: "Log out successful!"})
    } catch (error) {
        return res.staus(500).json({message: `Sign out error ${error}`})
    }
}