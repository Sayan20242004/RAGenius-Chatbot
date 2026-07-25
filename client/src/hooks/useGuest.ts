import { useEffect, useState } from "react";

import * as guestService from "../services/guest.service";

export default function useGuest() {

    const [guestId, setGuestId] = useState("");

    useEffect(() => {

        initializeGuest();

    }, []);

    const initializeGuest = async () => {

        // Already created
        const existingGuest = localStorage.getItem("guestId");

        if (existingGuest) {

            setGuestId(existingGuest);

            return;

        }

        // Another initialization is already running
        if (localStorage.getItem("creatingGuest") === "true") {

            return;

        }

        localStorage.setItem("creatingGuest", "true");

        try {

            const guest = await guestService.createGuest();

            localStorage.setItem(
                "guestId",
                guest.guestId
            );

            setGuestId(guest.guestId);

        } finally {

            localStorage.removeItem("creatingGuest");

        }

    };

    return guestId;

}