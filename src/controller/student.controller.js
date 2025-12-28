const catchAsync = require("../utils/catchAsync");
const {
  studentService: { addDetails, uploadDocs, getRequiredDocs },
} = require("../services");
const { successResponse, abortIf } = require("../utils/responder");
const httpStatus = require("http-status");

const addDetailsController = catchAsync(async (req, res, next) => {
  const create = await addDetails({ ...req.body, studentId: req.auth.id });
  return successResponse(res, create);
});

const uploadDocsController = catchAsync(async (req, res, next) => {
  const create = await uploadDocs({ ...req.body, studentId: req.auth.id });
  return successResponse(res, create);
});

const getRequiredDocsController = catchAsync(async (req, res, next) => {
  const { id: studentId } = req.auth;
  const get = await getRequiredDocs(studentId);
  return successResponse(res, get);
});

module.exports = {
  addDetailsController,
  uploadDocsController,
  getRequiredDocsController,
  getRequiredDocsController,
};
