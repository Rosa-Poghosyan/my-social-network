import { Link, useNavigate } from "react-router-dom";
import { type SubmitHandler, useForm } from "react-hook-form";
import type { NewUser } from "../../types/user.ts";
import { client } from "../../lib/api.ts";
import axios from "axios";
import type { IResponse } from "../../types/response.ts";
import {useContext, useState} from "react";
import {LoaderContext} from "../../components/loader.tsx";
import type {LoadingState} from "../../types/loader.ts";

export const Signup = () => {
    const { register, handleSubmit, formState: { errors }} = useForm<NewUser>();
    const {setIsLoading} = useContext(LoaderContext) as LoadingState;
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    const handleSignup: SubmitHandler<NewUser> = (data: NewUser) => {
        setIsLoading(true);
        client.post("/signup", data)
            .then(() => {
                navigate("/login");
            }).catch((error) => {
            if (axios.isAxiosError(error)) {
                const errorResponse = error.response?.data as IResponse;
                setError(errorResponse.message);
            }
        }).finally(() => {
            setIsLoading(false);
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
                    Create an Account
                </h1>
                <form className="space-y-6" onSubmit={handleSubmit(handleSignup)}>
                    {/* First Name */}
                    <div>
                        <label className="block text-gray-700 font-medium text-sm mb-2">
                            First Name
                        </label>
                        <input
                            {...register("name", { required: "First name is required" })}
                            type="text"
                            className="w-full px-4 py-3 rounded-xl border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 text-sm"
                            placeholder="Enter your first name"
                            aria-invalid={errors.name ? "true" : "false"}
                        />
                        {errors.name && (
                            <p className="mt-2 text-red-600 text-xs">{errors.name.message}</p>
                        )}
                    </div>

                    {/* Last Name */}
                    <div>
                        <label className="block text-gray-700 font-medium text-sm mb-2">
                            Last Name
                        </label>
                        <input
                            {...register("surname", { required: "Last name is required" })}
                            type="text"
                            className="w-full px-4 py-3 rounded-xl border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 text-sm"
                            placeholder="Enter your last name"
                            aria-invalid={errors.surname ? "true" : "false"}
                        />
                        {errors.surname && (
                            <p className="mt-2 text-red-600 text-xs">{errors.surname.message}</p>
                        )}
                    </div>

                    {/* Username */}
                    <div>
                        <label className="block text-gray-700 font-medium text-sm mb-2">
                            Username
                        </label>
                        <input
                            {...register("login", { required: "Username is required" })}
                            type="text"
                            className="w-full px-4 py-3 rounded-xl border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 text-sm"
                            placeholder="Enter your username"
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
                            {...register("password", {
                                required: "Password is required",
                                minLength: { value: 6, message: "Password must be at least 6 characters" }
                            })}
                            type="password"
                            className="w-full px-4 py-3 rounded-xl border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 text-sm"
                            placeholder="Enter your password"
                            aria-invalid={errors.password ? "true" : "false"}
                        />
                        {errors.password && (
                            <p className="mt-2 text-red-600 text-xs">{errors.password.message}</p>
                        )}
                    </div>

                    {/* Signup Button */}
                    <div className="pt-4">
                        <button
                            type="submit"
                            className="w-full bg-indigo-600 text-white py-3 rounded-xl font-medium text-sm shadow-md hover:bg-indigo-700 active:scale-[0.98] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                        >
                            Sign Up
                        </button>
                    </div>
                </form>

                {/* Link to Login */}
                <p className="text-sm text-center text-gray-600 mt-6">
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className="text-indigo-600 font-medium hover:underline focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                        Log in
                    </Link>
                </p>
            </div>
        </div>
    );
};