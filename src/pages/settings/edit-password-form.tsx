import { type SubmitHandler, useForm } from "react-hook-form";
import type { UpdateUserPassword } from "../../types/user.ts";
import { client } from "../../lib/api.ts";
import { isAxiosError } from "axios";
import {formMessagesHOC} from "../../HOCs/formMessagesHOC.tsx";
import {useContext} from "react";
import {LoaderContext} from "../../components/loader.tsx";
import type {FeedbackHandlers} from "../../types/feedback-handler.ts";
import type {LoadingState} from "../../types/loader.ts";

const EditPasswordForm = ({setError, setMessage}: FeedbackHandlers) => {
    const {setIsLoading} = useContext(LoaderContext) as LoadingState;
    const { register, handleSubmit, formState: { errors }, reset } = useForm<UpdateUserPassword>();
    const handleUpdatePassword: SubmitHandler<UpdateUserPassword> = (data) => {
        console.log(data)
        setIsLoading(true)
        client.patch('/update/password', data).then((resp) => {
            const body = resp.data;
            setError(null);
            setMessage(body.message);
            reset();
        }).catch((error) => {
            setMessage(null);
            if (isAxiosError(error)) {
                const errorResponse = error.response?.data;
                setError(errorResponse.message);
            }
        }).finally(() => {
            setIsLoading(false);
        });
    };

    return (
            <form className="space-y-6" onSubmit={handleSubmit(handleUpdatePassword)}>
                {/* Old Password */}
                <div>
                    <label className="block text-gray-700 font-medium text-sm mb-2">
                        Old Password
                    </label>
                    <input
                        {...register("oldPassword", { required: "Old password is required" })}
                        type="password"
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 text-sm"
                        placeholder="Enter old password"
                        aria-invalid={errors.oldPassword ? "true" : "false"}
                    />
                    {errors.oldPassword && (
                        <p className="mt-2 text-red-600 text-xs">{errors.oldPassword.message}</p>
                    )}
                </div>

                {/* New Password */}
                <div>
                    <label className="block text-gray-700 font-medium text-sm mb-2">
                        New Password
                    </label>
                    <input
                        {...register("newPassword", { required: "New password is required" })}
                        type="password"
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 text-sm"
                        placeholder="Enter new password"
                        aria-invalid={errors.newPassword ? "true" : "false"}
                    />
                    {errors.newPassword && (
                        <p className="mt-2 text-red-600 text-xs">{errors.newPassword.message}</p>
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

export default formMessagesHOC(EditPasswordForm);