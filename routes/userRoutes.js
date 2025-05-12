import { Router } from "express";

import { userService } from "../services/userService.js";
import { responseMiddleware } from "../middlewares/response.middleware.js";
import {
  createUserValid,
  updateUserValid,
} from "../middlewares/user.validation.middleware.js";

const router = Router();

router.get(
  "/",
  (req, res, next) => {
    try {
      const users = userService.getAllUsers();
      res.data = users;
    } catch (err) {
      res.err = err;
    }

    next();
  },
  responseMiddleware
);

router.get(
  "/:id",
  (req, res, next) => {
    try {
      const { id } = req.params;
      const user = userService.search({ id });
      res.data = user;
    } catch (err) {
      res.err = err;
    }

    next();
  },
  responseMiddleware
);

router.post(
  "/",
  createUserValid,
  (req, res, next) => {
    if (res.err) {
      return next();
    }

    try {
      const { body } = req;
      userService.addUser(body);
    } catch (err) {
      res.err = err;
    }

    next();
  },
  responseMiddleware
);

router.patch(
  "/:id",
  updateUserValid,
  (req, res, next) => {
    if (res.err) {
      return next();
    }

    try {
      const { body, params } = req;
      const { id } = params;
      userService.updateUser(id, body);
    } catch (err) {
      res.err = err;
    }

    next();
  },
  responseMiddleware
);

router.delete(
  "/:id",
  (req, res, next) => {
    try {
      const { id } = req.params;
      userService.deleteUser(id);
    } catch (err) {
      res.err = err;
    }

    next();
  },
  responseMiddleware
);

export { router };
