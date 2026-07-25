import User from "../models/User";

export const createUser = async (
    data: any
) => {
    return User.create(data);
};

export const findByEmail = async (
    email: string
) => {
    return User.findOne({ email });
};

export const findById = async (
    id: string
) => {
    return User.findById(id);
};