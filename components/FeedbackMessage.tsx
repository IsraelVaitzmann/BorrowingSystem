import { useEffect } from "react";
import type { Feedback } from "@/types";

interface FeedbackMessageProps {
  feedback: Feedback | null;
  onDismiss: () => void;
}

export default function FeedbackMessage({ feedback, onDismiss }: FeedbackMessageProps) {
  useEffect(() => {
    if (!feedback) return;
    const timeout = setTimeout(onDismiss, 3000);
    return () => clearTimeout(timeout);
  }, [feedback, onDismiss]);

  if (!feedback) return null;

  const isSuccess = feedback.type === "success";

  return (
    <div className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <div
        role="status"
        className={`flex items-center gap-2 rounded-lg border px-4 py-3 text-sm font-medium shadow-lg ${
          isSuccess ? "border-green-200 bg-green-50 text-green-800" : "border-red-200 bg-red-50 text-red-800"
        }`}
      >
        <span>{isSuccess ? "✅" : "⚠️"}</span>
        <span>{feedback.message}</span>
      </div>
    </div>
  );
}
