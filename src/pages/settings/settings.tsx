import EditPasswordForm from "./edit-password-form.tsx";
import EditLoginForm from "./edit-login-form.tsx";
import { useState } from "react";

export const Settings = () => {
    const [activeTab, setActiveTab] = useState<"login" | "password">("login");

    return (
        <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 p-4" style={{
            backgroundImage: "url('/image.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            minHeight: "100vh",
        }}>
            <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl p-8 md:p-10 flex flex-col md:flex-row gap-8">
                {/* Sidebar */}
                <aside className="w-full md:w-64 flex-shrink-0 border-b md:border-b-0 md:border-r border-gray-200 pb-6 md:pb-0 md:pr-6">
                    <h2 className="text-2xl font-semibold text-gray-900 mb-6">Account Settings</h2>
                    <nav className="space-y-2">
                        <button
                            onClick={() => setActiveTab("login")}
                            className={`w-full text-left px-4 py-3 rounded-xl font-medium text-sm transition-all duration-200 ease-in-out ${
                                activeTab === "login"
                                    ? "bg-indigo-600 text-white shadow-md"
                                    : "text-gray-600 hover:bg-indigo-50 hover:text-indigo-700"
                            } focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2`}
                            aria-current={activeTab === "login" ? "page" : undefined}
                        >
                            Edit Login
                        </button>
                        <button
                            onClick={() => setActiveTab("password")}
                            className={`w-full text-left px-4 py-3 rounded-xl font-medium text-sm transition-all duration-200 ease-in-out ${
                                activeTab === "password"
                                    ? "bg-indigo-600 text-white shadow-md"
                                    : "text-gray-600 hover:bg-indigo-50 hover:text-indigo-700"
                            } focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2`}
                            aria-current={activeTab === "password" ? "page" : undefined}
                        >
                            Edit Password
                        </button>
                    </nav>
                </aside>

                {/* Content */}
                <main className="flex-1">
                    <div className="bg-gray-50 rounded-2xl p-6 md:p-8">
                        {activeTab === "login" && <EditLoginForm formName="Update Login" />}
                        {activeTab === "password" && <EditPasswordForm formName="Update Password" />}
                    </div>
                </main>
            </div>
        </div>
    );
};