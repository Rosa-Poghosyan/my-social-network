import {useContext} from "react";
import { useForm } from "react-hook-form";
import type { UpdateLoginUser } from "../../types/user.ts";
import { client } from "../../lib/api.ts";
import axios from "axios";
import type { IResponse } from "../../types/response.ts";
import {LoaderContext} from "../../components/loader.tsx";
import {formMessagesHOC} from "../../HOCs/formMessagesHOC.tsx";
import type {LoadingState} from "../../types/loader.ts";
import type {FeedbackHandlers} from "../../types/feedback-handler.ts";

const EditLoginForm = ({setError, setMessage}: FeedbackHandlers) => {
    const {setIsLoading} = useContext(LoaderContext) as LoadingState;
    const { register, handleSubmit, formState: { errors }, reset } = useForm<UpdateLoginUser>();
    const handleUpdateLogin = (data: UpdateLoginUser) => {
        setIsLoading(true)
        client.patch('/update/login', data).then((resp) => {
            const body = resp.data as IResponse;
            setError(null);
            setMessage(body.message);
            reset();
        }).catch((error) => {
            setMessage(null);
            if (axios.isAxiosError(error)) {
                const errorResponse = error.response?.data as IResponse;
                setError(errorResponse.message);
            }
        })
            .finally(() => {
                setIsLoading(false)
            })
    };

    return (
            <form className="space-y-6" onSubmit={handleSubmit(handleUpdateLogin)}>
                {/* Current Password */}
                <div>
                    <label className="block text-gray-700 font-medium text-sm mb-2">
                        Current Password
                    </label>
                    <input
                        {...register("password", { required: "Current password is required" })}
                        type="password"
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 text-sm"
                        placeholder="Enter your current password"
                        aria-invalid={errors.password ? "true" : "false"}
                    />
                    {errors.password && (
                        <p className="mt-2 text-red-600 text-xs">{errors.password.message}</p>
                    )}
                </div>

                {/* New Login */}
                <div>
                    <label className="block text-gray-700 font-medium text-sm mb-2">
                        New Login
                    </label>
                    <input
                        {...register("newLogin", { required: "New login is required" })}
                        type="text"
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 text-sm"
                        placeholder="Enter new login"
                        aria-invalid={errors.newLogin ? "true" : "false"}
                    />
                    {errors.newLogin && (
                        <p className="mt-2 text-red-600 text-xs">{errors.newLogin.message}</p>
                    )}
                </div>

                {/* Submit */}
                <button
                    type="submit"
                    className="w-full bg-indigo-600 text-white py-3 rounded-xl font-medium text-sm shadow-md hover:bg-indigo-700 active:scale-[0.98] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                >
                    Save Changes
                </button>
            </form>
    );
};

export default formMessagesHOC(EditLoginForm);