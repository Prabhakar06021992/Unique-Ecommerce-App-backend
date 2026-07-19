/* const bcrypt  = require('bcrypt')
const User = require('../Models/Users')

const createUser = async (req ,res) => {
    try {

        const {name , email ,password } = req.body;

        if(!name || !email || !password){
            return res.status(400).json({success : false ,message: 'Name, email, and password are required' })
        }

        const existingUser = await User.findOne({ email: email.toLowerCase().trim() });
        if (existingUser) {
            return res.status(400).json({ success: false, message: 'Email already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        
        const user = new User({
        name: name.trim(),
        email: email.toLowerCase().trim(),
        password: hashedPassword
        });

        await user.save();

         console.log('User inserted successfully');

        res.status(201).json({
            success: true ,
            message : 'user registered successfully',
            user : {
                id: user._id,
                name: user.name,
                email: user.email
            }
        })
        
        
    } catch (error) {
        console.log(`Error is there ${error}`)
        res.status(500).json({message : 'Server Error'})
        
    }
}

const getUseDetails = async (req ,res) => {
    try {
        const user = await User.find()
        res.status(200).json(user)
        console.log(' getting the users data')
        
    } catch (error) {
        console.log(`Error is there ${error}`)
        res.status(500).json({message: 'server error'})
        
    }
}


const loginUser = async (req, res)=> {
    try {

        const {email , password } = req.body

        if (!email || !password) {
        return res.status(400).json({ success: false, message: 'Email and password are required' });
        }

        const user = await User.findOne({email: email.toLowerCase().trim()})

        if (!user) {
        return res.status(401).json({ success: false, message: 'Invalid email or password' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
        return res.status(401).json({ success: false, message: 'Invalid email or password' });
        }
        
            // Success
        res.status(200).json({
        success: true,
        message: 'Login successful',
        user: {
            id: user._id,
            name: user.name,
            email: user.email
        }
        });

    } catch (error) {
        console.error(`Login error: ${error}`);
        res.status(500).json({ success: false, message: 'Server error' });
        }
};
        


module.exports = {createUser ,getUseDetails , loginUser} */


const bcrypt  = require('bcrypt');
const jwt = require('jsonwebtoken'); // 👈 add jwt
const User = require('../Models/Users');

const JWT_SECRET = "yourSecretKey"; // 👉 Move to .env in real project

// --- REGISTER ---
const createUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Name, email, and password are required' });
    }

    const existingUser = await User.findOne({ email: email.toLowerCase().trim() });
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'Email already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password: hashedPassword,
      role: role || "user" // default user, but you can manually set admin in DB
    });

    await user.save();

    console.log('User inserted successfully');
    console.log('Inseted user role:', user.role , 'Inseted user name:', user.name , 'Inseted user email:', user.email);

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.log(`Error is there ${error}`);
    res.status(500).json({ message: 'Server Error' });
  }
};

// --- GET USERS ---
const getUseDetails = async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
    console.log('Getting the users data');
  } catch (error) {
    console.log(`Error is there ${error}`);
    res.status(500).json({ message: 'server error' });
  }
};

// --- LOGIN ---
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required' });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    // ✅ Generate JWT
    const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, { expiresIn: "1d" });

    res.status(200).json({
      success: true,
      message: 'Login successful',
      token, // 👈 frontend will use this token
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error(`Login error: ${error}`);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = { createUser, getUseDetails, loginUser };
