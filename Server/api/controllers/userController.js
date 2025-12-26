import bcrypt from "bcryptjs";
import {
  get_users,
  findUserByEmail,
  create_user,
  findUserByID,
  update_user,
  delete_user,
} from "../models/UserModel.js";
import { generateToken } from "../utils/generateToken.js";

//get all users
export const getAllUsers = async (req, res) => {
  try {
    const users = await get_users();
    if (!users || users.length === 0) {
      return res.status(404).json({ success: false, message: "Users Not Found!!" });
    }
    // Remove password from response
    const safeUsers = users.map(({ password, ...user }) => ({
      ...user,
      role: user.role || "Patient", // Default role if not set
    }));
    res.status(200).json({ success: true, users: safeUsers });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: "Database error!" });
  }
};

//cookie options
export const cookiesOptions = {
  path: "/",
  domain: "localhost",
  expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
  httpOnly: true,
  signed: true,
};

// user signup
export const userSignup = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const existingUser = await findUserByEmail(email);
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await create_user(name, email, hashedPassword);
    const token = generateToken({ id: user.id, email: email });

    return res
      .cookie("access-token", token, cookiesOptions)
      .status(201)
      .json({
        success: true,
        message: "User created Successfully",
        user: { id: user.id, email: user.email, username: user.name, name: user.name },
      });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//user login
export const userLogin = async (req, res) => {
  const { email, password } = req.body;
  try {
    const existingUser = await findUserByEmail(email);
    if (!existingUser) {
      return res.status(404).send("User not Found!!");
    }
    const isMatch = await bcrypt.compare(password, existingUser.password);
    if (!isMatch) {
      return res.status(400).send("Invalid password!!");
    }

    const token = generateToken({
      id: existingUser.id,
      email: existingUser.email,
    });

    res
      .cookie("access-token", token, cookiesOptions)
      .status(200)
      .json({
        success: true,
        message: "Logged in",
        user: { 
          id: existingUser.id, 
          email: existingUser.email, 
          username: existingUser.name, 
          name: existingUser.name,
          role: existingUser.role 
        },
      });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//user logout
export const userLogout = async (req, res) => {
    res
      .clearCookie("access-token", {
        path: "/",
        domain: "localhost",
        httpOnly: true,
        signed: true,
      })
      .status(200)
      .json({ success: true, message: "Logged out" });
};

//update users
export const updateUser = async (req, res) => {
  const id = req.user.id;
  const { name, email, password } = req.body;
  try {
    const existingUser = await findUserByID(id);
    if (!existingUser) {
      return res.status(404).json({ success: false, message: "User not Found !!" });
    }

    const updateData = {
      id,
      name: name ?? existingUser.name,
      email: email ?? existingUser.email,
      password: password ?? existingUser.password,
    };

    if (password) {
      updateData.password = await bcrypt.hash(password, 10);
    }

    const updatedUser = await update_user(updateData);
    res
      .status(200)
      .json({ success: true, message: "User Updated successfully", user: updatedUser });
  } catch (error) {
    console.error("Update error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

//update user role (admin only - can update any user)
export const updateUserRole = async (req, res) => {
  const { id, role } = req.body;
  try {
    if (!id || !role) {
      return res.status(400).json({ success: false, message: "User ID and role are required" });
    }

    const existingUser = await findUserByID(id);
    if (!existingUser) {
      return res.status(404).json({ success: false, message: "User not Found !!" });
    }

    const validRoles = ['Admin', 'Doctor', 'Nurse', 'Patient', 'Staff'];
    if (!validRoles.includes(role)) {
      return res.status(400).json({ success: false, message: "Invalid role" });
    }

    const updateData = { id, role };
    const updatedUser = await update_user(updateData);
    res
      .status(200)
      .json({ success: true, message: "User role updated successfully", user: updatedUser });
  } catch (error) {
    console.error("Update role error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

//delete user
export const deleteUser = async (req, res) => {
  const id = req.params.id;
  try {
    const deletedUser = await delete_user(id);
    if (!deletedUser) {
      return res.status(404).send("User not Found !!");
    }
    res.status(200).send("User deleted Successfully0");
  } catch (error) {
    console.error("Update error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

//get single user
export const getSingleUser = async (req, res) => {
  try {
    const userId = req.user.id;
    const existingUser = await findUserByID(userId);
    if (!existingUser) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({
      success: true,
      user: {
        id: existingUser.id,
        username: existingUser.name,
        name: existingUser.name,
        email: existingUser.email,
        role: existingUser.role || "Patient",
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch user data" });
  }
};
