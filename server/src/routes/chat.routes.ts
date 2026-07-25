import { Router } from "express";
import * as chatController from "../controllers/chat.controller";

const router = Router();

router.post(
    "/create",
    chatController.createChat
);

router.get(
    "/",
    chatController.getChats
);
router.post(
    "/ask",
    chatController.askQuestion
);

router.get(
    "/:chatId/messages",
    chatController.getMessages
);

export default router;