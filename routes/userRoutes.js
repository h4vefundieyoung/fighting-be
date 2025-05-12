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
  (_, res, next) => {
    try {
      res.data = userService.getAllUsers();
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
      res.data = userService.search({ id: req.params.id });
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
    if (!res.err) {
      try {
        userService.addUser(req.body);
      } catch (err) {
        res.err = err;
      }
    }

    next();
  },
  responseMiddleware
);

router.patch(
  "/:id",
  updateUserValid,
  (req, res, next) => {
    if (!res.err) {
      try {
        userService.updateUser(req.params.id, req.body);
      } catch (err) {
        res.err = err;
      }
    }

    next();
  },
  responseMiddleware
);

router.delete(
  "/:id",
  (req, res, next) => {
    try {
      userService.deleteUser(req.params.id);
    } catch (err) {
      res.err = err;
    }

    next();
  },
  responseMiddleware
);

export { router };
