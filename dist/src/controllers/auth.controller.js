"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.logout = exports.refreshToken = exports.login = exports.register = void 0;
const auth_service_1 = require("../services/auth.service");
// REGISTER
const register = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const body = req.body;
        const user = yield (0, auth_service_1.registerService)(body);
        res.status(201).json({
            message: "User created",
            user,
        });
    }
    catch (e) {
        res.status(400).json({ message: e.message });
    }
});
exports.register = register;
// LOGIN
const login = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const body = req.body;
        const data = yield (0, auth_service_1.loginService)(body);
        res.status(200).json(data);
    }
    catch (e) {
        res.status(401).json({ message: e.message });
    }
});
exports.login = login;
// REFRESH TOKEN
const refreshToken = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { token } = req.body;
        const accessToken = yield (0, auth_service_1.refreshService)(token);
        res.status(200).json({ accessToken });
    }
    catch (_a) {
        res.status(403).json({ message: "Invalid refresh token" });
    }
});
exports.refreshToken = refreshToken;
// LOGOUT
const logout = (_req, res) => __awaiter(void 0, void 0, void 0, function* () {
    res.status(200).json({ message: "Logged out successfully" });
});
exports.logout = logout;
