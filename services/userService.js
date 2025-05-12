import { userRepository } from "../repositories/userRepository.js";
import { NotFoundError, RequestError, errorMessages } from "../errors/index.js";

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
    this.normalizeData(userData);
    this.checkDuplicates(userData);
    return userRepository.create(userData);
  }

  updateUser(id, userData) {
    this.normalizeData(userData);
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
        errMessage = errorMessages.entityExists("email");
      } catch (e) {}
    }

    if (phone) {
      try {
        this.search({ phone });
        errMessage = errorMessages.entityExists("phone");
      } catch (e) {}
    }

    if (errMessage) throw new RequestError(errMessage);
  }

  normalizeData(userData) {
    if (userData?.email) userData.email = userData.email.toLowerCase();
  }
}

const userService = new UserService();

export { userService };
