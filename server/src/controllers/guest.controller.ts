import { Request, Response } from "express";
import * as guestService from "../services/guest.service";

export const createGuest = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const guest = await guestService.createGuest();

    res.status(201).json({
      success: true,
      guestId: guest.guestId,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Unable to create guest",
    });
  }
};