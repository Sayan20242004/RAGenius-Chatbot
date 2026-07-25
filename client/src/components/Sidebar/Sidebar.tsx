import { useState } from "react";

import type { Chat } from "../../types/chat";

interface SidebarProps {

    chats: Chat[];

    activeChatId: string;

    setActiveChatId: (id: string) => void;

    onNewChat: () => void;

    sidebarOpen: boolean;

}

const Sidebar = ({

    chats,

    activeChatId,

    setActiveChatId,

    onNewChat,

    sidebarOpen

}: SidebarProps) => {

    const [

        search,

        setSearch

    ] = useState("");

    const filteredChats = chats.filter(

        (chat) =>

            chat.title
                .toLowerCase()
                .includes(

                    search.toLowerCase()

                )

    );

    return (

        <div className={`sidebar ${sidebarOpen ? "open" : "closed"}`}>

            <div className="sidebar-header">

        <div className="logo-circle">
            A
        </div>

        <div className="logo-text">

            <h2>AskChat</h2>

            <span>AI Document Assistant</span>

        </div>

    </div>

            <input

                type="text"

                placeholder="Search chats..."

                value={search}

                className="search-container"

                onChange={(e) =>

                    setSearch(

                        e.target.value

                    )

                }

            />

            <button

                onClick={onNewChat}

                className="new-chat-sidebar"

            >

                + New Chat

            </button>

            {

                filteredChats.map((chat) => (

                    <div

                        key={chat._id}

                        className={

                            activeChatId === chat._id

                                ? "chat-item active-chat"

                                : "chat-item"

                        }

                        onClick={() =>

                            setActiveChatId(

                                chat._id

                            )

                        }

                    >

                        {chat.title}

                    </div>

                ))

            }

        </div>

    );

};

export default Sidebar;