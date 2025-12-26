import express from "express";
import {
  deleteUser,
  getAllUsers,
  getSingleUser,
  updateUser,
  updateUserRole,
  userLogin,
  userLogout,
  userSignup,
} from "../controllers/userController.js";
import { tokenValidation } from "../utils/verifyToken.js";
import {
  loginValidator,
  signupValidator,
  validate,
} from "../utils/validators.js";

const router = express.Router();

router.get("/get-all", tokenValidation, getAllUsers);
router.post("/signup", validate(signupValidator), userSignup);
router.post("/login", validate(loginValidator), userLogin);
router.post("/logout", userLogout);
router.get("/me", tokenValidation, getSingleUser);
router.patch("/update", tokenValidation, updateUser);
router.patch("/update-role", tokenValidation, updateUserRole);
router.delete("/delete/:id", tokenValidation, deleteUser);

export default router;
