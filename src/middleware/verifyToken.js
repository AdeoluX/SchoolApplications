const httpStatus = require("http-status");
const { abortIf } = require("../utils/responder");
const { verifyToken } = require("../utils/tokenManagement");
const { Roles } = require("../utils/constants");

const verify = (req, res, next) => {
  const token = req.headers["authorization"]?.split(" ")[1];
  abortIf(!token || token == "", httpStatus.FORBIDDEN, "You shall not pass");
  const data = verifyToken(token);
  abortIf(!data, httpStatus.FORBIDDEN, "You shall not pass");
  // const id = data.id;
  req.auth = data;
  next();
};

const permittedRoles = (roles) => (req, res, next) => {
  abortIf(
    !roles.includes(req.auth.role) && req.auth.role !== Roles.ROOT,
    httpStatus.FORBIDDEN,
    "You shall not pass"
  );
  next();
};

module.exports = {
  verify,
  permittedRoles,
};
