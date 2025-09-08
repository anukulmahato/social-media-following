
import asyncHandler from "express-async-handler";


/**
 * Get All User Data
 */
export const getAllUser = asyncHandler( async(req, res) => {
    res.status(200).json({ message: "Hello express" });
});


/**
 * Create New User Data
 */
export const createUser = asyncHandler( async(req, res) => {
    res.status(200).json(req.body)
});