import {
    useEffect,
    useRef,
    useState
} from "react";

import {
    FileText,
    LoaderCircle,
    CheckCircle2
} from "lucide-react";

import useMessages from "../../hooks/useMessages";
import * as documentService from "../../services/document.service";
import LoginModal from "../Auth/LoginModal";
//import { useNavigate } from "react-router-dom";

interface ChatWindowProps {
    chatId: string;
    onCreateChat: () => Promise<string>;
    loadChats: () => Promise<void>;
    toggleSidebar: () => void;
    sidebarOpen: boolean;
}

const ChatWindow = ({
    chatId,
    onCreateChat,
    loadChats,
    toggleSidebar,
    sidebarOpen
}: ChatWindowProps) => {

    //const navigate = useNavigate();

    const {
        messages,
        loading,
        askQuestion,
        //loadMessages
    } = useMessages(chatId);

    const user = localStorage.getItem("user")
    ? JSON.parse(localStorage.getItem("user")!)
    : null;

    const profileMenuRef =
    useRef<HTMLDivElement>(null);

    const [question, setQuestion] = useState("");

    const [selectedFile, setSelectedFile] =
        useState<File | null>(null);

    const [documentLoading, setDocumentLoading] =
    useState(false);

    const [documentReady, setDocumentReady] =
    useState(false);

    const [uploadedAttachment, setUploadedAttachment] =
    useState<any>(null);

    const [showProfileMenu, setShowProfileMenu] =
    useState(false);

    const [showLogin, setShowLogin] = useState(false);

    const bottomRef =
        useRef<HTMLDivElement>(null);

    const fileInputRef =
        useRef<HTMLInputElement>(null);

    useEffect(() => {

        bottomRef.current?.scrollIntoView({
            behavior: "smooth"
        });

    }, [messages, loading]);

    useEffect(() => {
        console.log("================================");
        console.log("ChatWindow messages changed");
        console.log("chatId:", chatId);
        console.log("messages:", messages);
        console.log("================================");
    }, [messages, chatId]);

    useEffect(() => {

    console.log("ChatWindow MOUNTED");

    return () => {

        console.log("ChatWindow UNMOUNTED");

    };

}, []);

useEffect(() => {

    const handleClickOutside = (
        event: MouseEvent
    ) => {

        if (
            profileMenuRef.current &&
            !profileMenuRef.current.contains(
                event.target as Node
            )
        ) {

            setShowProfileMenu(false);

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

}, []);

    const handleSend = async () => {

        if (!question.trim() && !selectedFile) return;

        let currentChatId = chatId;

        if (!currentChatId) {

            currentChatId = await onCreateChat();

        }

        //let attachments: any[] = [];

        let attachments: any[] = [];

if (uploadedAttachment) {

    attachments = [uploadedAttachment];

}

        await askQuestion(
            currentChatId,
            question,
            attachments
        );

        //await loadMessages();
        await loadChats();

        setQuestion("");

setTimeout(() => {

    setSelectedFile(null);

    setDocumentReady(false);

}, 800);

    };

    console.log("ChatWindow Render");
console.log("chatId =", chatId);
console.log("messages =", messages.length);
console.log(messages);

    return (

        <div className="chat-window">

            <div className="chat-header">

    <button
    className={`menu-btn ${sidebarOpen ? "shift" : ""}`}
    onClick={toggleSidebar}
>
    ☰
</button>

     <div className="header-actions">

    {!user ? (

        <button
            className="login-btn"
            onClick={() => setShowLogin(true)}
        >
            Login
        </button>

    ) : (

        <div
         className="profile-menu-wrapper"
         ref={profileMenuRef}
         >

            <button
                className="profile-btn"
                onClick={() =>
                    setShowProfileMenu(prev => !prev)
                }
            >
                👤 {user.name} ▾
            </button>

            {showProfileMenu && (

                <div className="profile-menu">

                    <div className="profile-info">

                        <strong>{user.name}</strong>

                        <span>{user.email}</span>

                    </div>

                    <button
                        className="logout-btn"
                        onClick={() => {

                            localStorage.removeItem("token");

                            localStorage.removeItem("user");

                            window.location.reload();

                        }}
                    >
                        Logout
                    </button>

                </div>

            )}

        </div>

    )}

    <button
        className="new-chat-btn"
        onClick={async () => {

            await onCreateChat();

        }}
    >
        + New Chat
    </button>

</div>


</div>

            <div className="messages">

    {messages.map((message) => {

        console.log("=================================");
        console.log("Rendering Message");
        console.log(message);
        console.log("Role:", message.role);
        console.log("Content:", message.content);
        console.log("Attachments:", message.attachments);
        console.log("Citations:", message.citations);
        console.log("=================================");

        return (

            <div key={message._id}>

                {/* ================= USER UPLOADED PDF ================= */}

                {message.role === "user" &&
                    message.attachments?.length > 0 && (

                        <div className="uploaded-document">

                            {message.attachments.map((file, index) => (

                                <div
                                    key={file.documentId || index}
                                    className="uploaded-file"
                                >

                                    <a
                                        href={file.cloudinaryUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                    >

                                        📄 {file.documentName}

                                    </a>

                                </div>

                            ))}

                        </div>

                    )}

                {/* ================= ASSISTANT MESSAGE ================= */}

                {message.content && (

                    <div
                        className={
                            message.role === "user"
                                ? "user-message"
                                : "assistant-message"
                        }
                    >

                        {message.content}

                        {message.role === "assistant" &&
                            message.citations?.length > 0 && (

                                <div className="citation-list">

                                    {message.citations.map((citation) => (

                                        <div
                                            key={citation.chunkId}
                                            className="citation-card"
                                        >

                                            <strong>

                                                📄 {citation.documentName}

                                            </strong>

                                            <br />

                                            Page {citation.pageNumber}

                                            <br />
                                            <br />

                                            {citation.snippet.length > 200
                                                ? citation.snippet.substring(0, 200) + "..."
                                                : citation.snippet}

                                        </div>

                                    ))}

                                </div>

                            )}

                    </div>

                )}

                {/* ================= ASSISTANT GENERATED PDF ================= */}

                {message.role === "assistant" &&
                    message.attachments?.length > 0 && (

                        <div className="uploaded-document">

                            {message.attachments.map((file, index) => (

                                <div
    key={file.cloudinaryUrl || index}
    className="generated-document-card"
>

    <div className="document-info">

        <div className="document-icon">
            📄
        </div>

        <div className="document-details">

            <div className="document-title">
                {file.documentName}
            </div>

            <div className="document-subtitle">
                AI Generated Document
            </div>

        </div>

    </div>

    <button
        className="download-btn"
        onClick={() => {

            const link =
                document.createElement("a");

            link.href = file.cloudinaryUrl;

            link.download = file.documentName;

            link.click();

        }}
    >

        Download

    </button>

</div>

                            ))}

                        </div>

                    )}

            </div>

        );

    })}

    {loading && (

        <div className="assistant-message">

            Thinking...

        </div>

    )}

    <div ref={bottomRef} />

</div>

            {/* ================= SELECTED FILE ================= */}

            {selectedFile && (

<div className="document-upload-card">

    <FileText
        size={22}
        className="pdf-icon"
    />

    <div className="document-upload-info">

        <div className="document-upload-name">

            {selectedFile.name}

        </div>

        {documentLoading ? (

            <div className="document-upload-status">

                <LoaderCircle
                    size={15}
                    className="loader-spin"
                />

                Preparing document...

            </div>

        ) : documentReady ? (

            <div className="document-upload-status ready">

                <CheckCircle2 size={15} />

                Ready

            </div>

        ) : null}

    </div>

    <button

        className="remove-document"

        onClick={() => {

            setSelectedFile(null);

            setDocumentLoading(false);

            setDocumentReady(false);

        }}

    >

        ✕

    </button>

</div>

)}

            <input
    ref={fileInputRef}
    type="file"
    accept=".pdf"
    style={{ display: "none" }}
    onChange={async (e) => {

        if (!e.target.files?.length) return;

        let currentChatId = chatId;

        if (!currentChatId) {

            currentChatId = await onCreateChat();

        }

        const file = e.target.files[0];

        setSelectedFile(file);

        setDocumentLoading(true);
        setDocumentReady(false);

        const uploadedDocument =
            await documentService.uploadDocument(
                currentChatId,
                file
            );

        setUploadedAttachment({
            documentId: uploadedDocument.documentId,
            documentName: uploadedDocument.documentName,
            cloudinaryUrl: uploadedDocument.cloudinaryUrl
        });

        setDocumentLoading(false);
        setDocumentReady(true);

    }}
/>

            <div className="chat-input">

                <button
                    className="attach-btn"
                    onClick={() =>
                        fileInputRef.current?.click()
                    }
                >

                    +

                </button>

                <input
                    value={question}
                    placeholder="Ask anything..."
                    onChange={(e) =>
                        setQuestion(e.target.value)
                    }
                    onKeyDown={(e) => {

                        if (e.key === "Enter") {

                            handleSend();

                        }

                    }}
                />

                <button
                    onClick={handleSend}
                >

                    Send

                </button>

            </div>

            {showLogin && (
        <LoginModal
            onClose={() => setShowLogin(false)}
        />
    )}


        </div>

    );

};

export default ChatWindow;