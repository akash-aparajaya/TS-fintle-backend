"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const user_controller_1 = require("../controllers/user.controller");
const router = (0, express_1.Router)();
router.get("/", user_controller_1.getUsers);
router.get("/error", (req, res, next) => {
    const error = new Error("Test error");
    error.status = 400;
    next(error);
});
exports.default = router;
