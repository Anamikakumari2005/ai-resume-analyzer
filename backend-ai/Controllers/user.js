const UserModel = require('../Models/user');
const ResumeModel = require('../Models/resume');


exports.register = async (req, res) => {
    try {
        const { name, email , photoUrl } = req.body;
        const userExist = await UserModel.findOne({ email: email });
        if(!userExist){
            let newUser = new UserModel({
                name,
                email,
                photoUrl
            });
            await newUser.save();
            res.status(200).json({ success: true, message: "User registered successfully", user: newUser });
        }
        return res.status(200).json({ success: true, message: "User already exists", user: userExist });
    } catch (error) {
        console.error("Error in user registration:", error);
        res.status(500).json({ success: false, message: "Server error during registration" });
    }   
}