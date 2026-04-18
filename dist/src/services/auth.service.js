"use strict";
// ======================================================
// Auth Service (Business Logic)
// ======================================================
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.refreshService = exports.loginService = exports.registerService = void 0;
const db_1 = require("../config/db");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const token_1 = require("../utils/token");
// REGISTER
const registerService = (data) => __awaiter(void 0, void 0, void 0, function* () {
    const { email, password } = data;
    const hashedPassword = yield bcryptjs_1.default.hash(password, 10);
    return db_1.prisma.users.create({
        data: { email, password: hashedPassword, name: data.name },
    });
});
exports.registerService = registerService;
// LOGIN
const loginService = (data) => __awaiter(void 0, void 0, void 0, function* () {
    const { email, password } = data;
    const user = yield db_1.prisma.users.findUnique({
        where: { email },
    });
    if (!user)
        throw new Error("User not found");
    const isMatch = yield bcryptjs_1.default.compare(password, user.password);
    if (!isMatch)
        throw new Error("Invalid credentials");
    return {
        user,
        accessToken: (0, token_1.generateAccessToken)({ userId: user.id }),
        refreshToken: (0, token_1.generateRefreshToken)({ userId: user.id }),
    };
});
exports.loginService = loginService;
// REFRESH
const refreshService = (token) => __awaiter(void 0, void 0, void 0, function* () {
    const decoded = (0, token_1.verifyRefreshToken)(token);
    return (0, token_1.generateAccessToken)({
        userId: decoded.userId,
    });
});
exports.refreshService = refreshService;
