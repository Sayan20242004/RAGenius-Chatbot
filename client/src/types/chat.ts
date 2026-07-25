export interface Chat {

    _id: string;

    title: string;

    ownerType: "guest" | "user";

    ownerId: string;

    summary: string;

    createdAt: string;

    updatedAt: string;

}