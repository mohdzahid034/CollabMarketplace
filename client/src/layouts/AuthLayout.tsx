import { Link, Outlet } from "react-router";
function AuthLayout() {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-6 px-4 sm:px-6 lg:px-8">

            <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
                <Link
                    to="/"
                    className="inline-block text-2xl font-extrabold tracking-tight text-gray-900 hover:opacity-80"
                >
                    CollabMarketplace
                </Link>
                <p className="mt-2 text-sm text-gray-500">
                    Connect. Collaborate. Grow.
                </p>
            </div>

            <div className="mt-4  sm:mx-auto sm:w-full sm:max-w-md">
                <div className="bg-white py-8 px-6 shadow-sm border border-gray-200 rounded-xl sm:px-10">
                    <Outlet />
                </div>
            </div>

            <div className="mt-6 text-center">
                <Link to="/" className="text-sm text-gray-500 hover:text-gray-800">
                    &larr; Back to home
                </Link>
            </div>
        </div>
    );
}
export default AuthLayout;