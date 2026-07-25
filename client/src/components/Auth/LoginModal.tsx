import { useState } from "react";
import * as authService from "../../services/auth.service";
import SignupModal from "./SignupModal";

interface LoginModalProps {
    onClose: () => void;
}

export default function LoginModal({
    onClose
}: LoginModalProps) {

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [showSignup, setShowSignup] =
        useState(false);

    const handleLogin = async () => {

        try {

            console.log("Login guestId:", localStorage.getItem("guestId"));

            const data = await authService.login(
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

            onClose();

            window.location.reload();

        } catch (err: any) {

            alert(
                err?.response?.data?.message ??
                "Login failed"
            );

        }

    };

    // Replace Login with Signup
    if (showSignup) {

        return (

            <SignupModal
                onClose={onClose}
            />

        );

    }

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

                <h2>Welcome Back</h2>

                <p className="login-subtitle">
                    Login to access your chats from any device.
                </p>

                <input
                    type="email"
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
                    onClick={handleLogin}
                >
                    Login
                </button>

                <p className="register-text">

                    Don't have an account?

                    <span
                        style={{
                            cursor: "pointer",
                            fontWeight: 600
                        }}
                        onClick={() =>
                            setShowSignup(true)
                        }
                    >
                        {" "}Create one
                    </span>

                </p>

            </div>

        </div>

    );

}