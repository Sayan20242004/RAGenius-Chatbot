import { useState } from "react";
import * as authService from "../../services/auth.service";

interface SignupModalProps {
    onClose: () => void;
}

export default function SignupModal({
    onClose
}: SignupModalProps) {

    const [name, setName] = useState("");

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const handleSignup = async () => {

        try {

            console.log("Signup guestId:", localStorage.getItem("guestId"));

            const data =
                await authService.signup(
                    name,
                    email,
                    password,
                     localStorage.getItem("guestId") ?? undefined
                );

            localStorage.setItem(
                "token",
                data.token
            );

            localStorage.setItem(
                "user",
                JSON.stringify(data.user)
            );

            localStorage.removeItem("guestId");

            onClose();

            window.location.reload();

        }

        catch (err: any) {

            alert(
                err?.response?.data?.message ??
                "Signup failed"
            );

        }

    };

    return (

        <div
            className="login-overlay"
            onClick={onClose}
        >

            <div
                className="login-modal"
                onClick={(e) => e.stopPropagation()}
            >

                <button
                    className="close-btn"
                    onClick={onClose}
                >
                    ✕
                </button>

                <h2>Create Account</h2>

                <p className="login-subtitle">

                    Create your RAGenius account.

                </p>

                <input
                    placeholder="Name"
                    value={name}
                    onChange={(e) =>
                        setName(e.target.value)
                    }
                />

                <input
                    placeholder="Email"
                    value={email}
                    onChange={(e) =>
                        setEmail(e.target.value)
                    }
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) =>
                        setPassword(e.target.value)
                    }
                />

                <button
                    className="login-submit"
                    onClick={handleSignup}
                >

                    Create Account

                </button>

            </div>

        </div>

    );

}