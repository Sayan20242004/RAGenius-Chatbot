import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import { errorMiddleware } from "./middleware/error.middleware";
import documentRoutes from "./routes/document.routes";
import chatRoutes from "./routes/chat.routes";
import authRoutes from "./routes/auth.routes";
import path from "path";

import guestRoutes from "./routes/guest.routes";

const app = express();

app.use(cors());
app.use(helmet());
app.use(compression());
app.use(cookieParser());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(morgan("dev"));

// Routes
app.use("/api/guest", guestRoutes);

// Health Check
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is running 🚀",
  });
});
app.use("/api/document", documentRoutes);
app.use("/api/chat", chatRoutes);
app.use(

    "/uploads",

    express.static(

        path.join(__dirname, "../uploads")

    )

);

app.use("/api/auth", authRoutes);

app.use(errorMiddleware);

export default app;