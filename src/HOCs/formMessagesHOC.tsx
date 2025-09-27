import {type JSX, useState} from "react";
import type {FeedbackHandlers} from "../types/feedback-handler.ts";
import type {ComponentType} from "react";
import type {FormMessageProps} from "../types/forms.ts";

export const formMessagesHOC = (
    Form: ComponentType<FeedbackHandlers>
): ({formName}: FormMessageProps) => JSX.Element => {

    return ({formName}: FormMessageProps) => {
        const [error, setError] = useState<string | null>(null);
        const [successMessage, setMessage] = useState<string | null>(null);

        return (
            <div className="bg-gray-50 rounded-2xl p-6 md:p-8">
                <h1 className="text-2xl font-semibold text-gray-900 mb-6 text-center md:text-left">
                    {formName}
                </h1>
                {/* Success Message */}
                {successMessage && (
                    <div className="p-4 mb-6 rounded-xl bg-green-50 text-green-700 text-sm shadow-sm">
                        {successMessage}
                    </div>
                )}
                {/* Error Message */}
                {error && (
                    <div className="p-4 mb-6 rounded-xl bg-red-50 text-red-700 text-sm shadow-sm text-center">
                        {error}
                    </div>
                )}
                <Form setError={setError} setMessage={setMessage} />
            </div>
        );
    }
}