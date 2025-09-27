import { NavLink, Outlet, useNavigate,  } from "react-router-dom";
import type { NavLinkRenderProps } from "react-router-dom";
import { useEffect, useState } from "react";
import { client } from "../../lib/api.ts";
import type { IUser } from "../../types/user.ts";

export const Layout = () => {
    const navItems = [
        { name: "Profile", path: "" },
        { name: "Posts", path: "posts" },
        { name: "Followers", path: "followers" },
        { name: "Settings", path: "settings" },
    ];
    const [account, setAccount] = useState<IUser | null>(null);
    const navigate = useNavigate();

    useEffect(() => {
        client.get('/verify').then((res) => {
            setAccount(res.data.payload as IUser);
        }).catch(() => {
            navigate('/login');
        });
    }, [navigate]);

    return account && (
        <div className="min-h-screen bg-indigo-50">
            {/* Navbar */}
            <nav className="bg-white shadow-lg">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16 items-center">
                        <h1 className="text-2xl font-semibold text-indigo-600">My Social Network</h1>
                        <div className="flex space-x-4">
                            {navItems.map((item) => (
                                <NavLink
                                    key={item.name}
                                    to={item.path}
                                    end
                                    className={({ isActive }: NavLinkRenderProps) =>
                                        `px-4 py-2 rounded-xl font-medium text-sm transition-all duration-200 ease-in-out ${
                                            isActive
                                                ? "bg-indigo-600 text-white shadow-md"
                                                : "text-gray-600 hover:bg-indigo-50 hover:text-indigo-700"
                                        } focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2`
                                    }
                                >
                                    {item.name}
                                </NavLink>
                            ))}
                        </div>
                    </div>
                </div>
            </nav>

            {/* Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="bg-gray-50 rounded-2xl p-6 md:p-8">
                    <Outlet context={{ account }} />
                </div>
            </div>
        </div>
    );
};