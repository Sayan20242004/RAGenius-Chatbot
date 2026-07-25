import Guest from "../models/Guest";

export const createGuest = async () => {
    return Guest.create({});
};

export const findGuestById = async (
    id: string
) => {
    return Guest.findById(id);
};

export const markMigrated = async (
    id: string
) => {
    return Guest.findByIdAndUpdate(
        id,
        {
            migrated: true,
        },
        {
            new: true,
        }
    );
};
export const findByGuestId = async (
    guestId: string
) => {
    return Guest.findOne({
        guestId,
    });
};