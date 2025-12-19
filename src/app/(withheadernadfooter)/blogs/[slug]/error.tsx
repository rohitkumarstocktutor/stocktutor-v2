"use client";

import { useRouter } from "next/navigation";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    const navigate = useRouter();

    const handleReload = () => {
        navigate.back();
        reset();
    };

    return (
        <div>
            <h2>Something went wrong!</h2>
            <button
                onClick={

                    () => {
                        handleReload();
                    }
                }
            >
                Try again
            </button>
        </div>
    );
}
