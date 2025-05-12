import { userRepository } from "../repositories/userRepository.js";
import { NotFoundError, RequestError } from "../errors/index.js";

class UserService {
  getAllUsers() {
    const users = userRepository.getAll();
    return users;
  }

  search(search) {
    const item = userRepository.getOne(search);
    if (!item) {
      throw new NotFoundError();
    }
    return item;
  }

  addUser(userData) {
    this.checkDuplicates(userData);
    return userRepository.create(userData);
  }

  updateUser(id, userData) {
    this.search({ id });
    this.checkDuplicates(userData);
    return userRepository.update(id, userData);
  }

  deleteUser(id) {
    this.search({ id });
    return userRepository.delete(id);
  }

  checkDuplicates({ email, phone }) {
    let errMessage = "";

    if (email) {
      try {
        this.search({ email });
        errMessage = "User with this email exists";
      } catch (e) {}
    }

    if (phone) {
      try {
        this.search({ phone });
        errMessage = "User with this phone number exists";
      } catch (e) {}
    }

    if(errMessage) throw new RequestError(errMessage);
  }
}

const userService = new UserService();

export { userService };
