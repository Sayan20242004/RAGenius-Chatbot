import dotenv from "dotenv";

dotenv.config();

export const env = {
  PORT: Number(process.env.PORT) || 5000,
  MONGO_URI: process.env.MONGO_URI || "",
  JWT_SECRET: process.env.JWT_SECRET || "",
  GROQ_API_KEY: process.env.GROQ_API_KEY || "",
  PYTHON_SERVICE: process.env.PYTHON_SERVICE || "",
  CLOUDINARY_CLOUD_NAME:
        process.env.CLOUDINARY_CLOUD_NAME!,

    CLOUDINARY_API_KEY:
        process.env.CLOUDINARY_API_KEY!,

    CLOUDINARY_API_SECRET:
        process.env.CLOUDINARY_API_SECRET!,
};
