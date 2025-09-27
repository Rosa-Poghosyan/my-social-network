import type { IUser } from "../../types/user.ts";
import { useOutletContext } from "react-router-dom";

export const Profile = () => {
    const { account } = useOutletContext<{ account: IUser }>();

    return (
        <div className="bg-gray-50 rounded-2xl p-6 md:p-8 w-full max-w-7xl mx-auto" style={{
            backgroundImage: "url('../../public/trees.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            minHeight: "100vh",
        }}>
            <h1 className="text-2xl font-semibold text-gray-900 mb-6 text-center md:text-left">
                Profile
            </h1>

            <div className="space-y-8">
                {/* Avatar and Name */}
                <div className="flex flex-col items-center md:items-start md:flex-row md:space-x-6">
                    <div className="w-24 h-24 rounded-full bg-indigo-100 flex items-center justify-center text-3xl font-bold text-indigo-600 shadow-sm">
                        {account.name.charAt(0).toUpperCase()}{account.surname.charAt(0).toUpperCase()}
                    </div>
                    <div className="mt-4 md:mt-0 text-center md:text-left">
                        <h2 className="text-xl md:text-2xl font-semibold text-gray-900">
                            {account.name} {account.surname}
                        </h2>
                    </div>
                </div>

                {/* Profile Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
                        <span className="block text-sm font-medium text-gray-700">First Name</span>
                        <span className="block text-gray-900 text-base">{account.name}</span>
                    </div>
                    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
                        <span className="block text-sm font-medium text-gray-700">Last Name</span>
                        <span className="block text-gray-900 text-base">{account.surname}</span>
                    </div>
                </div>

                {/* Edit Profile Button */}
                <div className="pt-4">
                    <button
                        className="w-full md:w-auto px-6 py-3 bg-indigo-600 text-white rounded-xl font-medium text-sm shadow-md hover:bg-indigo-700 active:scale-[0.98] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                    >
                        Edit Profile
                    </button>
                </div>
            </div>
        </div>
    );
};