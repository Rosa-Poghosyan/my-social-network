type MessageSetter = (msg: string | null) => void;

export interface FeedbackHandlers {
    setError: MessageSetter;
    setMessage: MessageSetter;
}