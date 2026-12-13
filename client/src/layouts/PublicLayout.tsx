import { Link, Outlet } from "react-router";

function PublicLayout() {
    return (
        <div className="min-h-screen flex flex-col">
            <header className="border-b px-6 py-4 flex items-center justify-between">
                <Link to="/" className="text-2xl font-bold">
                    CollabMarketplace
                </Link>

                <nav aria-label="Main navigation" className="flex items-center gap-6">
                    <Link to="/" className="px-4 py-2 "> Home </Link>
                    <Link to="/login" className="px-4 py-2 "> login </Link>
                    <Link to="/signup" className="px-4 py-2 "> Sign up </Link>
                    <Link to="/about" className="px-4 py-2 "> About Us </Link>
                </nav>
            </header>

            <main className="flex-1">
                <Outlet />
            </main>

            <footer className="border-t px-6 py-4 text-sm text-gray-500 text-center">
                © {new Date().getFullYear()} CollabPlatform. All rights reserved.
            </footer>
        </div>
    );
}
export default PublicLayout;