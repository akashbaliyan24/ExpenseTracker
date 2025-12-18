import bcrypt from "bcryptjs"
import { User } from "../models/User.js"
import jwt from "jsonwebtoken"

// genrate jwt token 

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "1h" })
}

export const registerUser = async (req, res) => {
    const { fullName, email, password, profileImageUrl } = req.body;

    if (!fullName || !password || !email) {
        return res.status(400).json({ message: "All field required" });
    }

    try {
        // check if email already exists 
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "eamil already exist" });
        }
        // create user 
        const user = await User.create({
            fullName,
            email,
            password,
            profileImageUrl,
        });
        res.status(201).json({
            id: user._id,
            user,
            token: generateToken(user._id)
        });
    } catch (error) {
        res.status(500).json({ message: "Error ", error: error.message })
    }
}

// login user 
export const loginUser = async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ message: "All field are required" });
    }
    try {
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({ message: "Invalid Credentials" });
        }

        const isPasswordMatch = await bcrypt.compare(password, user.password)

        if (!isPasswordMatch) {
            return res.status(400).json({
                message: "Invalid Password"
            });
        }
        res.status(200).json({
            id: user._id,
            user,
            token: generateToken(user._id),
        })
    } catch (error) {
        res.status(500).json({
            message: "something went wrong", error: error.message
        })
    }
};

export const getUserInfo = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select("-password");
        if (!user) {
            return res.status(400).json({ message: "User not found" })
        }
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({message:"Error while getting info",error:error.message})
    }
}