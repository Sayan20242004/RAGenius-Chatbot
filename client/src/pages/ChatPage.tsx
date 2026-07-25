import { useEffect,useRef, useState } from "react";

import Sidebar from "../components/Sidebar/Sidebar";
import ChatWindow from "../components/Chat/ChatWindow";

import useGuest from "../hooks/useGuest";
import useChat from "../hooks/useChat";

export default function ChatPage() {

    const guestId = useGuest();

    const user = localStorage.getItem("user")
        ? JSON.parse(localStorage.getItem("user")!)
        : null;

    const ownerType =
        user ? "user" : "guest";

    const ownerId =
        user ? user._id : guestId;

    const [
        activeChatId,
        setActiveChatId
    ] = useState("");

    const sidebarRef = useRef<HTMLDivElement>(null);

    const [
        creatingNewChat,
        setCreatingNewChat
    ] = useState(false);

    const [
        sidebarOpen,
        setSidebarOpen
    ] = useState(false);

    const toggleSidebar = () =>
        setSidebarOpen(prev => !prev);

    const {
        chats,
        createChat,
        loadChats
    } = useChat(
        ownerType,
        ownerId
    );

    useEffect(() => {

        if (
            !creatingNewChat &&
            !activeChatId &&
            chats.length > 0
        ) {

            setActiveChatId(chats[0]._id);

        }

    }, [
        chats,
        activeChatId,
        creatingNewChat
    ]);

    useEffect(() => {

    const handleClickOutside = (
        event: MouseEvent
    ) => {

        if (
            sidebarOpen &&
            sidebarRef.current &&
            !sidebarRef.current.contains(
                event.target as Node
            )
        ) {

            setSidebarOpen(false);

        }

    };

    document.addEventListener(
        "mousedown",
        handleClickOutside
    );

    return () => {

        document.removeEventListener(
            "mousedown",
            handleClickOutside
        );

    };

}, [sidebarOpen]);

    const handleNewChat = () => {

        setCreatingNewChat(true);

        setActiveChatId("");

    };

    if (!ownerId) {

        return <div>Loading...</div>;

    }

    return (

        <div className="app">

            <Sidebar
            //ref={sidebarRef}
                chats={chats}
                activeChatId={activeChatId}
                setActiveChatId={setActiveChatId}
                onNewChat={handleNewChat}
                sidebarOpen={sidebarOpen}
            />


{sidebarOpen && (

    <div
        className="sidebar-backdrop"
        onClick={() => setSidebarOpen(false)}
    />

)}

            <div
                className={`chat-container ${
                    sidebarOpen
                        ? "sidebar-open"
                        : "sidebar-closed"
                }`}
            />

            <ChatWindow
                chatId={activeChatId}
                loadChats={loadChats}
                toggleSidebar={toggleSidebar}
                sidebarOpen={sidebarOpen}
                onCreateChat={async () => {

                    const chat =
                        await createChat();

                    setActiveChatId(chat._id);

                    setCreatingNewChat(false);

                    return chat._id;

                }}
            />

        </div>

    );

}