import {
  registerUserService,
  loginUserService,
} from "./auth.service.js";

import {
  registerSchema,
  loginSchema,
} from "./auth.validation.js";

export const registerUser = async (req, res) => {
  try {
    const validatedData = registerSchema.parse(req.body);

    const user = await registerUserService(validatedData);

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: user,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const loginUser = async (req, res) => {
  try {
    const validatedData = loginSchema.parse(req.body);

    const result = await loginUserService(
      validatedData.email,
      validatedData.password
    );

    res.status(200).json({
      success: true,
      message: "Login successful",
      data: result,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};