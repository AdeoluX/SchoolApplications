/**
 * Define Various Queries for the specific Table Name.
 */
const userDTO = (data) => {
  const { firstName, lastName, isActive, email, phone, _id } = data;
  const user = {
    firstName,
    lastName,
    isActive,
    email,
    phone,
    id: _id,
  };
  return user;
};

module.exports = {
  userDTO,
};
