import User from "../../models/user.js";

export const createUser = async (userData) => {
  const user = await User.create(userData);
  return user._id.toString();
};

export const findUserForSignIn = ({ userEmail, userName }) => {
  const query = userEmail ? { email: userEmail } : { username: userName };
  return User.findOne(query).select("+password");
};

export const findUserById = (userId) => User.findById(userId).select("_id");

export const findUserProfileById = (userId) =>
  User.findById(userId).select("username email");

export default createUser;