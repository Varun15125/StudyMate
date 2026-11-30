import TopNavbar from "../components/dashboard/TopNavbar.jsx";
import { useRef, useState } from "react";
import {
    FileText,
    Upload,
    Search,
    File,
    FileImage,
    FileSpreadsheet,
    FileType,
    Trash2,
    Download,
    FolderOpen,
} from "lucide-react";

import "./Documents.css";

function Documents() {
    const [documents, setDocuments] = useState([]);
    const [search, setSearch] = useState("");
    const fileInputRef = useRef(null);

    const handleUpload = (event) => {
        const files = Array.from(event.target.files || []);

        const newDocuments = files.map((file) => ({
            id: `${file.name}-${file.lastModified}-${Math.random()}`,
            name: file.name,
            size: (file.size / 1024).toFixed(1) + " KB",
            type: file.type,
            file,
        }));

        setDocuments((previous) => [...newDocuments, ...previous]);
        event.target.value = "";
    };

    const handleDelete = (id) => {
        setDocuments((previous) =>
            previous.filter((document) => document.id !== id)
        );
    };

    const getFileIcon = (type) => {
        if (type.includes("image")) return FileImage;
        if (type.includes("spreadsheet") || type.includes("excel")) {
            return FileSpreadsheet;
        }
        if (type.includes("pdf")) return FileType;
        return FileText;
    };

    const filteredDocuments = documents.filter((document) =>
        document.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <main className="documents-page">
            <TopNavbar title="My Documents" />
            {/* <header className="documents-header">
                <div>
                    <span className="documents-eyebrow">YOUR LEARNING SPACE</span>
                    <h1>My Documents</h1>
                    <p>Keep all your study materials organized in one place.</p>
                </div>

                <button
                    className="documents-upload-button"
                    onClick={() => fileInputRef.current?.click()}
                >
                    <Upload size={18} />
                    Upload document
                </button>

                <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    hidden
                    onChange={handleUpload}
                    accept=".pdf,.doc,.docx,.txt,.ppt,.pptx,.xls,.xlsx,.png,.jpg,.jpeg"
                />
            </header> */}

            <section className="documents-stats">
                <div className="documents-stat-card">
                    <span className="documents-stat-icon"><FileText /></span>
                    <div>
                        <h3>{documents.length}</h3>
                        <p>Total documents</p>
                    </div>
                </div>

                <div className="documents-stat-card">
                    <span className="documents-stat-icon"><FolderOpen /></span>
                    <div>
                        <h3>{documents.length}</h3>
                        <p>Uploaded files</p>
                    </div>
                </div>
            </section>

            <section className="documents-content">
                <div className="documents-toolbar">
                    <div>
                        <h2>All documents</h2>
                        <p>Your uploaded study materials</p>
                    </div>

                    <div className="documents-search">
                        <Search size={18} />
                        <input
                            type="text"
                            placeholder="Search documents..."
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                        />
                    </div>
                </div>

                {filteredDocuments.length === 0 ? (
                    <div className="documents-empty">
                        <span><FolderOpen size={32} /></span>
                        <h3>
                            {search ? "No documents found" : "No documents yet"}
                        </h3>
                        <p>
                            {search
                                ? "Try searching with another name."
                                : "Upload your notes, PDFs, and study materials to get started."}
                        </p>

                        {!search && (
                            <button onClick={() => fileInputRef.current?.click()}>
                                <Upload size={17} />
                                Upload your first document
                            </button>
                        )}
                    </div>
                ) : (
                    <div className="documents-list">
                        {filteredDocuments.map((document) => {
                            const Icon = getFileIcon(document.type);

                            return (
                                <article className="document-item" key={document.id}>
                                    <span className="document-file-icon">
                                        <Icon size={22} />
                                    </span>

                                    <div className="document-details">
                                        <h3>{document.name}</h3>
                                        <p>{document.size}</p>
                                    </div>

                                    <a
                                        className="document-action"
                                        href={URL.createObjectURL(document.file)}
                                        download={document.name}
                                        aria-label={`Download ${document.name}`}
                                    >
                                        <Download size={18} />
                                    </a>

                                    <button
                                        className="document-action delete"
                                        onClick={() => handleDelete(document.id)}
                                        aria-label={`Delete ${document.name}`}
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </article>
                            );
                        })}
                    </div>
                )}
            </section>
        </main>
    );
}

export default Documents;
