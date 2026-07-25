export interface SidebarProps {

    activeChatId: string;

    setActiveChatId: (
        id: string
    ) => void;

    onNewChat: () => void;

}