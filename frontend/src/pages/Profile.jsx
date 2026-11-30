import TopNavbar from "../components/dashboard/TopNavbar.jsx";
import { useState } from "react";
import {
    UserRound,
    Mail,
    CalendarDays,
    ShieldCheck,
    LockKeyhole,
    LogOut,
    Save,
    Eye,
    EyeOff,
    Settings,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import "./Profile.css";

function Profile() {
    const { user, logout } = useAuth();

    const [name, setName] = useState(user?.name || "");
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [showCurrent, setShowCurrent] = useState(false);
    const [showNew, setShowNew] = useState(false);

    const [profileLoading, setProfileLoading] = useState(false);
    const [passwordLoading, setPasswordLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleProfileUpdate = async (event) => {
        event.preventDefault();

        if (!name.trim()) {
            setError("Please enter your name.");
            return;
        }

        setProfileLoading(true);
        setMessage("");
        setError("");

        try {
            // Backend profile-update endpoint will be added next.
            const response = await api("/auth/profile", {
                method: "PUT",
                body: JSON.stringify({ name: name.trim() }),
            });

            setMessage(response.message || "Profile updated successfully.");
        } catch (err) {
            setError(err.message);
        } finally {
            setProfileLoading(false);
        }
    };

    const handlePasswordChange = async (event) => {
        event.preventDefault();

        setMessage("");
        setError("");

        if (newPassword.length < 8) {
            setError("New password must contain at least 8 characters.");
            return;
        }

        if (newPassword !== confirmPassword) {
            setError("New passwords do not match.");
            return;
        }

        setPasswordLoading(true);

        try {
            // Backend password-change endpoint will be added next.
            const response = await api("/auth/change-password", {
                method: "PUT",
                body: JSON.stringify({
                    currentPassword,
                    newPassword,
                }),
            });

            setMessage(response.message || "Password changed successfully.");
            setCurrentPassword("");
            setNewPassword("");
            setConfirmPassword("");
        } catch (err) {
            setError(err.message);
        } finally {
            setPasswordLoading(false);
        }
    };

    const handleLogout = async () => {
        try {
            await logout();
        } catch (err) {
            setError(err.message || "Unable to log out.");
        }
    };

    const joinedDate = user?.createdAt
        ? new Date(user.createdAt).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric",
        })
        : "Not available";

    return (
        <main className="profile-page">
            <TopNavbar title="Profile & Settings" />
            {/* <header className="profile-header">
                <div>
                    <span className="profile-eyebrow">ACCOUNT MANAGEMENT</span>
                    <h1>Profile & Settings</h1>
                    <p>Manage your personal information and account security.</p>
                </div>
            </header> */}

            {message && (
                <div className="profile-message" role="status">
                    {message}
                </div>
            )}

            {error && (
                <div className="profile-error" role="alert">
                    {error}
                </div>
            )}

            <section className="profile-card">
                <div className="profile-card-heading">
                    <span className="profile-heading-icon"><UserRound /></span>
                    <div>
                        <h2>User profile</h2>
                        <p>Your account information</p>
                    </div>
                </div>

                <div className="profile-user-summary">
                    <div className="profile-avatar">
                        {(user?.name || "U").charAt(0).toUpperCase()}
                    </div>

                    <div>
                        <h3>{user?.name || "User"}</h3>
                        <p>{user?.email || "No email available"}</p>
                        <span className="profile-status">
                            <span /> Active account
                        </span>
                    </div>
                </div>

                <div className="profile-information">
                    <div>
                        <Mail size={17} />
                        <span>Email address</span>
                        <strong>{user?.email || "Not available"}</strong>
                    </div>

                    <div>
                        <CalendarDays size={17} />
                        <span>Member since</span>
                        <strong>{joinedDate}</strong>
                    </div>

                    <div>
                        <ShieldCheck size={17} />
                        <span>Study streak</span>
                        <strong>{user?.studyStreak ?? 0} days</strong>
                    </div>
                </div>
            </section>

            <section className="profile-card">
                <div className="profile-card-heading">
                    <span className="profile-heading-icon"><Settings /></span>
                    <div>
                        <h2>Personal information</h2>
                        <p>Update your account details</p>
                    </div>
                </div>

                <form onSubmit={handleProfileUpdate} className="profile-form">
                    <label>
                        Full name
                        <input
                            type="text"
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                            placeholder="Enter your name"
                            minLength={2}
                            maxLength={50}
                            required
                        />
                    </label>

                    <label>
                        Email address
                        <input
                            type="email"
                            value={user?.email || ""}
                            disabled
                        />
                        <small>Email address cannot currently be changed.</small>
                    </label>

                    <button type="submit" disabled={profileLoading}>
                        <Save size={17} />
                        {profileLoading ? "Saving..." : "Save changes"}
                    </button>
                </form>
            </section>

            <section className="profile-card">
                <div className="profile-card-heading">
                    <span className="profile-heading-icon"><LockKeyhole /></span>
                    <div>
                        <h2>Change password</h2>
                        <p>Keep your account secure with a strong password</p>
                    </div>
                </div>

                <form onSubmit={handlePasswordChange} className="profile-form">
                    <label>
                        Current password
                        <div className="profile-password-input">
                            <input
                                type={showCurrent ? "text" : "password"}
                                value={currentPassword}
                                onChange={(event) => setCurrentPassword(event.target.value)}
                                placeholder="Enter current password"
                                autoComplete="current-password"
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowCurrent((previous) => !previous)}
                                aria-label="Toggle current password visibility"
                            >
                                {showCurrent ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </label>

                    <label>
                        New password
                        <div className="profile-password-input">
                            <input
                                type={showNew ? "text" : "password"}
                                value={newPassword}
                                onChange={(event) => setNewPassword(event.target.value)}
                                placeholder="Enter new password"
                                minLength={8}
                                autoComplete="new-password"
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowNew((previous) => !previous)}
                                aria-label="Toggle new password visibility"
                            >
                                {showNew ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </label>

                    <label>
                        Confirm new password
                        <input
                            type="password"
                            value={confirmPassword}
                            onChange={(event) => setConfirmPassword(event.target.value)}
                            placeholder="Confirm new password"
                            autoComplete="new-password"
                            required
                        />
                    </label>

                    <button type="submit" disabled={passwordLoading}>
                        <LockKeyhole size={17} />
                        {passwordLoading ? "Updating..." : "Update password"}
                    </button>
                </form>
            </section>

            <section className="profile-card profile-logout-card">
                <div className="profile-card-heading">
                    <span className="profile-heading-icon logout-icon">
                        <LogOut />
                    </span>
                    <div>
                        <h2>Logout</h2>
                        <p>Sign out of your StudyMate AI account.</p>
                    </div>
                </div>

                <button className="profile-logout-button" onClick={handleLogout}>
                    <LogOut size={17} />
                    Logout from account
                </button>
            </section>
        </main>
    );
}

export default Profile;
