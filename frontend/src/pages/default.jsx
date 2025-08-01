import { Link } from "react-router-dom";

export function Default() {
    return (
        <div className="bg-zinc-900 w-screen h-screen flex flex-col justify-center items-center text-white font-bold text-3xl gap-4">
            404 Source Not Found!
            <Link to="/" className="text-base bg-white text-black px-4 py-2 rounded-md hover:bg-gray-200">
                Go to Home
            </Link>
        </div>
    );
}
