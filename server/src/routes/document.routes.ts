import { Router } from "express";

import { upload } from "../middleware/upload.middleware";

import * as documentController from "../controllers/document.controller";

const router = Router();

router.post(

    "/upload",

    upload.single("pdf"),

    documentController.uploadDocument

);

router.get(

    "/:chatId",

    documentController.getDocuments

);
export default router;