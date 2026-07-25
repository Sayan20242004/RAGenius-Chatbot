import { v4 as uuidv4 } from "uuid";
import Guest from "../models/Guest";

export const createGuest = async () => {
  const guestId = uuidv4();

  const guest = await Guest.create({
    guestId,
  });

  return guest;
};

export const findGuest = async (guestId: string) => {
  return await Guest.findOne({ guestId });
};