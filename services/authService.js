import { userService } from "./userService.js";
import { NotFoundError } from "../errors/NotFound.js";

class AuthService {
  login(userData) {
    const user = userService.search(userData);
    if (!user) {
      throw new NotFoundError();
    }
    return user;
  }
}

const authService = new AuthService();

export { authService };
