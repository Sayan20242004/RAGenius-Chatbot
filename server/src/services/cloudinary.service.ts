import cloudinary from "../config/cloudinary";

export const uploadPDF = async (

    filePath: string

) => {

    return cloudinary.uploader.upload(

        filePath,

        {

            resource_type: "raw",

            folder: "ragenius"

        }

    );

};

export const uploadGeneratedPDF = async (

    pdfPath: string

) => {

    return cloudinary.uploader.upload(

        pdfPath,

        {

            resource_type: "raw",

            folder: "ragenius/generated"

        }

    );

};