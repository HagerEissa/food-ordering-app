const userRepo = require("../repositorty/user.repo");
const hashing = require("../utils/hashing");
const auth = require("../utils/auth");

//register
const register = async (user_data) => {
  if (!user_data.email || !user_data.password || !user_data.name) {
    console.log(user_data);
    throw Error("name , email and password are required");
  }
  const email = user_data.email;
  const password = user_data.password;
  const user = await userRepo.getByEmail(email);
  if (user) {
    throw Error("user already exist");
  }
  const hashedPassword = await hashing.hashPassword(password);
  user_data.password = hashedPassword;

  const newUser = await userRepo.createUser(user_data);
  return {
    id: newUser.id,
    name: newUser.name,
    email: newUser.email,
    role: newUser.role,
    // newUser
  };
};

//signIn
const signIn = async (user_data) => {
  if (!user_data.email || !user_data.password) {
    // console.log(user_data);
    throw Error("email and password are required");
  }

  const { email, password } = user_data;
  const user = await userRepo.getByEmail(email);
  //Validate email
  if (user) {
    const isMatch = await hashing.isMatch(password, user.password);
    //validate password
    if (isMatch) {
      //create access token
      const token = auth.createAccessToken({
        userName: user.name,
        email: user.email,
        id: user.id,
        role: user.role,
      });
      return {
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      };
    } else {
      throw Error("invalid email or password");
    }
  } else {
    throw Error("invalid email or password");
  }
};

module.exports = {
  register,
  signIn,
};
