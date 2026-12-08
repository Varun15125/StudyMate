
import TopNavbar from "../components/dashboard/TopNavbar.jsx";
import { useEffect, useRef, useState } from "react";

import {
    FileText,
    Upload,
    Search,
    FileImage,
    FileSpreadsheet,
    FileType,
    Trash2,
    Download,
    FolderOpen,
} from "lucide-react";

import "./Documents.css";

const API_URL =
    import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const MAX_FILE_SIZE = 3 * 1024 * 1024;

function formatFileSize(bytes) {
    if (bytes < 1024 * 1024) {
        return (bytes / 1024).toFixed(1) + " KB";
    }

    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
}

async function getErrorMessage(response) {
    try {
        const data = await response.json();
        return data.message || "Something went wrong.";
    } catch {
        return "Something went wrong. Please try again.";
    }
}

function Documents() {
    const [documents, setDocuments] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const fileInputRef = useRef(null);

    // Fetch documents from backend
    const fetchDocuments = async () => {
        try {
            setError("");

            const response = await fetch(`${API_URL}/documents`, {
                method: "GET",
                credentials: "include",
            });

            if (!response.ok) {
                throw new Error(await getErrorMessage(response));
            }

            const data = await response.json();

            setDocuments(data.documents || []);
        } catch (err) {
            setError(err.message || "Unable to load documents.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDocuments();
    }, []);

    // Upload selected documents
    const handleUpload = async (event) => {
        const files = Array.from(event.target.files || []);

        if (files.length === 0) return;

        setError("");
        setSuccess("");

        // Validate file sizes before uploading
        const oversizedFile = files.find(
            (file) => file.size > MAX_FILE_SIZE
        );

        if (oversizedFile) {
            setError(`${oversizedFile.name} exceeds the 3 MB limit.`);
            event.target.value = "";
            return;
        }

        setUploading(true);

        let uploadedCount = 0;

        try {
            // Backend accepts one file per request
            for (const file of files) {
                const formData = new FormData();
                formData.append("document", file);

                const response = await fetch(`${API_URL}/documents/upload`, {
                    method: "POST",
                    credentials: "include",
                    body: formData,
                });

                if (!response.ok) {
                    throw new Error(await getErrorMessage(response));
                }

                uploadedCount++;
            }

            await fetchDocuments();

            setSuccess(
                uploadedCount === 1
                    ? "Document uploaded successfully."
                    : `${uploadedCount} documents uploaded successfully.`
            );
        } catch (err) {
            setError(err.message || "Unable to upload document.");

            // Refresh in case some files were uploaded before an error
            await fetchDocuments();
        } finally {
            setUploading(false);
            event.target.value = "";
        }
    };

    // Download document
    const handleDownload = async (document) => {
        try {
            setError("");
            setSuccess("");

            const response = await fetch(
                `${API_URL}/documents/download/${document._id}`,
                {
                    method: "GET",
                    credentials: "include",
                }
            );

            if (!response.ok) {
                throw new Error(await getErrorMessage(response));
            }

            const blob = await response.blob();
            const downloadUrl = URL.createObjectURL(blob);

            const link = window.document.createElement("a");
            link.href = downloadUrl;
            link.download = document.originalName;

            window.document.body.appendChild(link);
            link.click();
            link.remove();

            URL.revokeObjectURL(downloadUrl);
        } catch (err) {
            setError(err.message || "Unable to download document.");
        }
    };

    // Delete document
    const handleDelete = async (id, name) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${name}"?`
        );

        if (!confirmed) return;

        try {
            setError("");
            setSuccess("");

            const response = await fetch(`${API_URL}/documents/${id}`, {
                method: "DELETE",
                credentials: "include",
            });

            if (!response.ok) {
                throw new Error(await getErrorMessage(response));
            }

            setDocuments((previous) =>
                previous.filter((document) => document._id !== id)
            );

            setSuccess("Document deleted successfully.");
        } catch (err) {
            setError(err.message || "Unable to delete document.");
        }
    };

    // Select icon based on file type
    const getFileIcon = (type = "") => {
        if (type.includes("image")) return FileImage;

        if (
            type.includes("spreadsheet") ||
            type.includes("excel")
        ) {
            return FileSpreadsheet;
        }

        if (type.includes("pdf")) return FileType;

        return FileText;
    };

    // Search documents
    const filteredDocuments = documents.filter((document) =>
        document.originalName
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    return (
        <main className="documents-page">
            <TopNavbar title="My Documents" />

            <section className="documents-stats">
                <div className="documents-stat-card">
                    <span className="documents-stat-icon">
                        <FileText />
                    </span>

                    <div>
                        <h3>{documents.length}</h3>
                        <p>Total documents</p>
                    </div>
                </div>

                <div className="documents-stat-card">
                    <span className="documents-stat-icon">
                        <FolderOpen />
                    </span>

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

                    <button
                        className="documents-upload-button"
                        onClick={() => fileInputRef.current?.click()}
                        disabled={uploading}
                    >
                        <Upload size={18} />
                        {uploading ? "Uploading..." : "Upload document"}
                    </button>

                    <input
                        ref={fileInputRef}
                        type="file"
                        multiple
                        hidden
                        onChange={handleUpload}
                        accept=".pdf,.doc,.docx,.txt,.ppt,.pptx,.xls,.xlsx,.png,.jpg,.jpeg"
                    />
                </div>

                <p style={{ fontSize: "13px", color: "#777", marginTop: "12px" }}>
                    Maximum file size: 3 MB per document.
                </p>

                {error && (
                    <p role="alert" style={{ color: "#dc2626", marginTop: "12px" }}>
                        {error}
                    </p>
                )}

                {success && (
                    <p role="status" style={{ color: "#16a34a", marginTop: "12px" }}>
                        {success}
                    </p>
                )}

                {loading ? (
                    <div className="documents-empty">
                        <h3>Loading documents...</h3>
                    </div>
                ) : filteredDocuments.length === 0 ? (
                    <div className="documents-empty">
                        <span>
                            <FolderOpen size={32} />
                        </span>

                        <h3>
                            {search ? "No documents found" : "No documents yet"}
                        </h3>

                        <p>
                            {search
                                ? "Try searching with another name."
                                : "Upload your notes, PDFs, and study materials to get started."}
                        </p>

                        {!search && (
                            <button
                                onClick={() => fileInputRef.current?.click()}
                                disabled={uploading}
                            >
                                <Upload size={17} />
                                Upload your first document
                            </button>
                        )}
                    </div>
                ) : (
                    <div className="documents-list">
                        {filteredDocuments.map((document) => {
                            const Icon = getFileIcon(document.mimeType);

                            return (
                                <article
                                    className="document-item"
                                    key={document._id}
                                >
                                    <span className="document-file-icon">
                                        <Icon size={22} />
                                    </span>

                                    <div className="document-details">
                                        <h3>{document.originalName}</h3>

                                        <p>
                                            {formatFileSize(document.size)}
                                        </p>
                                    </div>

                                    <button
                                        className="document-action"
                                        onClick={() => handleDownload(document)}
                                        aria-label={`Download ${document.originalName}`}
                                    >
                                        <Download size={18} />
                                    </button>

                                    <button
                                        className="document-action delete"
                                        onClick={() =>
                                            handleDelete(document._id, document.originalName)
                                        }
                                        aria-label={`Delete ${document.originalName}`}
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
