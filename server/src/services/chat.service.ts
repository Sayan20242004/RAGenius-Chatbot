import * as guestRepo from "../repositories/guest.repository";
import * as chatRepo from "../repositories/chat.repository";

export const createChat = async (
    ownerType: "guest" | "user",
    ownerId: string
) => {

    let actualOwnerId = ownerId;

    if (ownerType === "guest") {

        const guest = await guestRepo.findByGuestId(ownerId);

        if (!guest) {
            throw new Error("Guest not found");
        }

        actualOwnerId = guest._id.toString();
    }

    console.log("Creating chat for owner:", actualOwnerId);

    return chatRepo.createChat({
        title: "New Chat",
        ownerType,
        ownerId: actualOwnerId,
        summary: "",
    });
};
export const getChats = async (
    ownerType: "guest" | "user",
    ownerId: string
) => {

    let actualOwnerId = ownerId;

    if (ownerType === "guest") {

        const guest = await guestRepo.findByGuestId(ownerId);

        if (!guest) {
            throw new Error("Guest not found");
        }

        actualOwnerId = guest._id.toString();
    }

    return chatRepo.getChats(
        ownerType,
        actualOwnerId
    );
};

export const searchChats = async (

    ownerType: "guest" | "user",

    ownerId: string,

    query: string

) => {

    return chatRepo.searchChats(

        ownerType,

        ownerId,

        query

    );

};

export const migrateGuestChats = async (
    guestId: string,
    userId: string
) => {

    console.log("Guest UUID:", guestId);

    const guest =
        await guestRepo.findByGuestId(
            guestId
        );

    console.log("Guest document:", guest);

    if (!guest) {

        throw new Error("Guest not found");

    }

    const result =
        await chatRepo.migrateGuestChats(
            guest._id.toString(),
            userId
        );

    console.log("Migration Result:", result);

    return result;

};