"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const admin_controller_1 = require("../controllers/admin.controller");
const router = (0, express_1.Router)();
/**
 * POST /api/admin/register
 * Register a new admin user
 * Requires: name, email, password, adminSecretKey
 */
router.post('/register', admin_controller_1.registerAdminHandler);
exports.default = router;
