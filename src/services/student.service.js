const httpStatus = require("http-status");
const bcrypt = require("bcryptjs");
const { generateToken } = require("../utils/tokenManagement");
const { abortIf } = require("../utils/responder");
const { userDTO } = require("../DTOs/user.dto");
const genericRepo = require("../dbservices");
const { uploadToCloudinary } = require("../utils/cloudinary.utils");

const addDetails = async ({
  budget,
  preferredCountries,
  intendedMajor,
  levelOfStudy,
  studentId,
}) => {
  const student = await genericRepo
    .setOptions("Student", {
      condition: { _id: studentId },
      changes: {
        preferences: {
          budget,
          preferredCountries,
          levelOfStudy,
          intendedMajor,
        },
      },
    })
    .update();
  abortIf(student == null, httpStatus.BAD_REQUEST, "Unable to add details");
  return student;
};

const getRequiredDocs = async (studentId) => {
  //check student exists
  const student = await genericRepo
    .setOptions("Student", {
      condition: { _id: studentId },
    })
    .findOne();
  abortIf(!student, httpStatus.NOT_FOUND, "Student not found");
  //get document types for the agency and  requiredForLevel Array includes student's levelOfStudy
  const docTypes = await genericRepo
    .setOptions("DocumentType", {
      condition: {
        agencyId: student.agencyId,
        requiredForLevels: { $in: [student.preferences.levelOfStudy] },
      },
    })
    .findAll();
  return docTypes;
};

const uploadDocs = async ({ studentId, documentType, documentFile }) => {
  //check student exists
  const student = await genericRepo
    .setOptions("Student", {
      condition: { _id: studentId },
    })
    .findOne();
  abortIf(!student, httpStatus.NOT_FOUND, "Student not found");
  //check that the documentType for the agency exists
  const docType = await genericRepo
    .setOptions("DocumentType", {
      condition: { agencyId: student.agencyId, _id: documentType },
    })
    .findOne();
  abortIf(!docType, httpStatus.NOT_FOUND, "Document Type not found for agency");
  //get the mime type of the uploaded file
  const mimeType = documentFile.mimetype;
  //check if mime type is allowed
  abortIf(
    !docType.documentFormat.includes(mimeType),
    httpStatus.BAD_REQUEST,
    "File type not allowed"
  );
  //upload the file to cloudinary
  const uploadResult = await uploadToCloudinary(
    documentFile.tempFilePath,
    `student_documents/${studentId}`
  );
  //create the document record
  const document = await genericRepo
    .setOptions("Document", {
      data: {
        reference: "Student",
        referenceId: studentId,
        type: documentType,
        fileUrl: uploadResult.secure_url,
      },
    })
    .create();
  abortIf(
    document == null,
    httpStatus.BAD_REQUEST,
    "Unable to upload document"
  );
  return document;
};

module.exports = {
  addDetails,
  uploadDocs,
  getRequiredDocs,
};
