import {type SubmitHandler, useForm} from "react-hook-form";
import type {LoginUser} from "../../types/user.ts";
import {client} from "../../lib/api.ts";
import axios from "axios";
import type {IResponse} from "../../types/response.ts";
import {useContext, useState} from "react";
import {useNavigate} from "react-router-dom";
import {LoaderContext} from "../../components/loader.tsx";
import type {LoadingState} from "../../types/loader.ts";

export const Login = () => {
    const {register, handleSubmit, formState: {errors}} = useForm<LoginUser>();
    const {setIsLoading} = useContext(LoaderContext) as LoadingState;
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    const handleLogin: SubmitHandler<LoginUser> = (data: LoginUser) => {
        setIsLoading(true)
        client.post("/login", data)
            .then(() => {
                navigate("/profile");
            })
            .catch((error) => {
                if (axios.isAxiosError(error)) {
                    const errorResponse = error.response?.data as IResponse;
                    setError(errorResponse.message);
                }
            }).finally(() => {
            setIsLoading(false)
        });
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-indigo-50 p-4">
            <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8">
                {/* Error Message */}
                {error && (
                    <div className="p-4 mb-6 rounded-xl bg-red-50 text-red-700 text-sm shadow-sm text-center">
                        {error}
                    </div>
                )}
                <h1 className="text-2xl font-semibold text-gray-900 mb-6 text-center">
                    Welcome Back
                </h1>
                <form className="space-y-6" onSubmit={handleSubmit(handleLogin)}>
                    {/* Username */}
                    <div>
                        <label className="block text-gray-700 font-medium text-sm mb-2">
                            Login
                        </label>
                        <input
                            {...register("login", {required: "Login is required"})}
                            type="text"
                            className="w-full px-4 py-3 rounded-xl border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 text-sm"
                            placeholder="Enter your login"
                            aria-invalid={errors.login ? "true" : "false"}
                        />
                        {errors.login && (
                            <p className="mt-2 text-red-600 text-xs">{errors.login.message}</p>
                        )}
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-gray-700 font-medium text-sm mb-2">
                            Password
                        </label>
                        <input
                            {...register("password", {required: "Password is required"})}
                            type="password"
                            className="w-full px-4 py-3 rounded-xl border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 text-sm"
                            placeholder="Enter your password"
                            aria-invalid={errors.password ? "true" : "false"}
                        />
                        {errors.password && (
                            <p className="mt-2 text-red-600 text-xs">{errors.password.message}</p>
                        )}
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-4 pt-4">
                        <button
                            type="submit"
                            className="flex-1 bg-indigo-600 text-white py-3 rounded-xl font-medium text-sm shadow-md hover:bg-indigo-700 active:scale-[0.98] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                        >
                            Login
                        </button>
                        <button
                            type="button"
                            className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-medium text-sm shadow-md hover:bg-gray-200 active:scale-[0.98] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2"
                        >
                            Cancel
                        </button>
                    </div>
                </form>

                {/* Signup Link */}
                <p className="text-sm text-center text-gray-600 mt-6">
                    Don’t have an account?{" "}
                    <a
                        href="/signup"
                        className="text-indigo-600 font-medium hover:underline focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                        Sign up
                    </a>
                </p>
            </div>
        </div>
    );
};