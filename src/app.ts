import express from "express";
import { errorHandler } from "./shared/middleware/ErrorHandler";
import UserRouter from "./modules/user/UserRoutes";
import { authenticate } from "./modules/user/UserAuthentic";

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
//app.use("/users", router);
app.use("/users", authenticate, UserRouter);

// Error Handling
app.use(errorHandler);

export default app;
