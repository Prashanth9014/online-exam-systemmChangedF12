"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerAdminHandler = registerAdminHandler;
const admin_service_1 = require("../services/admin.service");
/**
 * Validate admin registration request body
 */
function validateAdminRegisterBody(body) {
    const { name, email, password, secretKey } = body;
    if (!name || typeof name !== 'string') {
        throw new Error('Name is required');
    }
    if (!email || typeof email !== 'string') {
        throw new Error('Email is required');
    }
    if (!password || typeof password !== 'string' || password.length < 6) {
        throw new Error('Password must be at least 6 characters long');
    }
    if (!secretKey || typeof secretKey !== 'string') {
        throw new Error('Admin secret key is required');
    }
    return { name, email, password, secretKey };
}
/**
 * Check if error is a validation or authentication error
 */
function isValidationOrAuthError(message) {
    const knownErrors = [
        'Name is required',
        'Email is required',
        'Password is required',
        'Password must be at least 6 characters long',
        'Admin secret key is required',
    ];
    return knownErrors.includes(message) || message.includes('exists');
}
/**
 * Check if error is an invalid secret key error
 */
function isInvalidSecretKeyError(message) {
    return message === 'Invalid admin secret key';
}
/**
 * Admin registration controller
 * POST /api/admin/register
 * Creates a new admin user with role = 'admin'
 * Requires valid secret key
 */
async function registerAdminHandler(req, res, next) {
    try {
        const input = validateAdminRegisterBody(req.body);
        const result = await (0, admin_service_1.registerAdmin)(input);
        res.status(201).json(result);
    }
    catch (error) {
        if (error instanceof Error && isInvalidSecretKeyError(error.message)) {
            res.status(403).json({ message: error.message });
            return;
        }
        if (error instanceof Error && isValidationOrAuthError(error.message)) {
            res.status(400).json({ message: error.message });
            return;
        }
        next(error);
    }
}
