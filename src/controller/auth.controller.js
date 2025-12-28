const catchAsync = require("../utils/catchAsync");
const {
  authService: { registerAgency, login, studentLogin, studentRegister },
} = require("../services");
const { successResponse, abortIf } = require("../utils/responder");
const httpStatus = require("http-status");

const registerAgencyController = catchAsync(async (req, res, next) => {
  const create = await registerAgency({ ...req.body });
  return successResponse(res, create);
});

const studentRegisterController = catchAsync(async (req, res, next) => {
  const create = await studentRegister({ ...req.body });
  return successResponse(res, create);
});

const studentLoginController = catchAsync(async (req, res, next) => {
  const { email, password } = req.body;
  const log_in = await studentLogin(email, password);
  return successResponse(res, log_in);
});

const loginController = catchAsync(async (req, res, next) => {
  const { email, password } = req.body;
  const log_in = await login(email, password);
  return successResponse(res, log_in);
});

module.exports = {
  registerAgencyController,
  loginController,
  studentRegisterController,
  studentLoginController,
};
