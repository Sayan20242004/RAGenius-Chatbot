interface DocumentPanelProps {

    chatId: string;

}

const DocumentPanel = ({

    chatId

}: DocumentPanelProps) => {

    return (

        <div className="document-panel">

            <h2>Documents</h2>

            <p>

                {chatId || "No chat selected"}

            </p>

        </div>

    );

};

export default DocumentPanel;