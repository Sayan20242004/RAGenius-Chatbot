import Document from "../models/Document";

export const createDocument = async (
    data: any
) => {
    return Document.create(data);
};

export const getDocuments = async (
    chatId: string
) => {
    return Document.find({
        chatId,
    });
};

export const updateStatus = async (

    id: string,

    status: string,

    pageCount: number,

    chunkCount: number,

    cloudinaryUrl?: string,

    cloudinaryPublicId?: string

) => {

    return Document.findByIdAndUpdate(

        id,

        {

            status,

            pageCount,

            chunkCount,

            cloudinaryUrl,

            cloudinaryPublicId

        },

        {

            new: true,

        }

    );

};

// =====================================================
// NEW
// =====================================================

export const updateDocument = async (

    id: string,

    data: any

) => {

    return Document.findByIdAndUpdate(

        id,

        data,

        {

            new: true

        }

    );

};

export const findById = async (
    id: string
) => {
    return Document.findById(id);
};