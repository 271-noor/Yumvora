import jwt from 'jsonwebtoken';

// generate token for perticular user through user id 
const genToken = async (userId) => {
    try {
        // generate token with user id and secret key with expiry time of 7 days
        const token = await jwt.sign({userId}, process.env.JWT_SECRET, {expiresIn : "7d"})

        return token
    } catch (error) {
        console.log(error)
    }
}

export default genToken