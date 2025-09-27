import { Link } from "react-router-dom";

export const Home = () => {
    return (
        <div className="min-h-screen bg-indigo-50 flex flex-col items-center justify-center p-4" style={{
            backgroundImage: "url('../public/bg.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            minHeight: "100vh",
        }}>
            <div className="max-w-7xl mx-auto text-center">
                {/* Hero Section */}
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                    Welcome to My Social Network
                </h1>
                <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                    Connect with friends, share your moments, and build your community. Join us today to start your journey!
                </p>

                {/* Call to Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                        to="/signup"
                        className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-medium text-sm shadow-md hover:bg-indigo-700 active:scale-[0.98] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                    >
                        Create Account
                    </Link>
                    <Link
                        to="/login"
                        className="px-8 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium text-sm shadow-md hover:bg-gray-200 active:scale-[0.98] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2"
                    >
                        Log In
                    </Link>
                </div>

                {/* Optional Visual Element */}
                <div className="mt-12">
                    <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-3xl mx-auto">
                        <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-4">
                            Join Our Community
                        </h2>
                        <p className="text-gray-600 text-sm md:text-base">
                            Discover a platform where you can express yourself, connect with like-minded people, and share your stories. Whether you're here to make new friends or showcase your creativity, we have a place for you.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};