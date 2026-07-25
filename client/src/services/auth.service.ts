import api from "../api/axios";

export const login = async (
    email: string,
    password: string,
    guestId?: string
) => {

    const res = await api.post(

        "/auth/login",

        {
            email,
            password,
            guestId
        }

    );

    return res.data;

};

export const signup = async (
    name: string,
    email: string,
    password: string,
    guestId?: string
) => {

    const res = await api.post(

        "/auth/signup",

        {
            name,
            email,
            password,
            guestId
        }

    );

    return res.data;

};