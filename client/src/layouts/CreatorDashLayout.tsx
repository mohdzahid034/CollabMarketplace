
import { useEffect, useState } from "react";
import { Link, NavLink, Outlet } from "react-router";

// creator dashboard navigation
const navigation = [
    { label: "Overview", path: "/creator/overview", icon: "◫" },
    { label: "Discover Campaigns", path: "/creator/discover-campaigns", icon: "▤" },
    { label: "My Proposals", path: "/creator/proposals", icon: "⌕" },
    { label: "Invitations", path: "/creator/invitations", icon: "▱" },
    { label: "Active Projects", path: "/creator/projects", icon: "▱" },
    { label: "Earning & Payouts", path: "/creator/earning", icon: "▣" },
    { label: "My Profile", path: "/creator/profile", icon: "▥" },
    { label: "Account Center", path: "/creator/settings", icon: "⚙" },
];

// Mobile bottom navigation
const mobileNavigation = [
    { label: "Discover Campaigns", path: "/creator/dicover-campaigns", icon: "⌕" },
    { label: "Proposals", path: "/creator/proposals", icon: "▤" },
    { label: "Overview", path: "/creator/overview", icon: "◫" },
    { label: "Projects", path: "/creator/projects", icon: "▣" },
];

// Temporary creator data.
// Replace this with authenticated creator profile data from the API later.
const creator = {
    name: "Dhurv Rathi",
    logoUrl: "",
};

function CreatorDashLayout() {
    const [menuOpen, setMenuOpen] = useState(false);

    // Navigation items not displayed in the mobile bottom bar
    const remainingNavigation = navigation.filter(
        (item) =>
            !mobileNavigation.some(
                (mobileItem) => mobileItem.path === item.path
            )
    );

    // Close mobile menu when Escape is pressed
    useEffect(() => {
        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === "Escape") {
                setMenuOpen(false);
            }
        }

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-900">

            {/* DESKTOP SIDEBAR */}
            <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col bg-slate-900 text-slate-200 shadow-xl lg:flex">

                {/* PRODUCT BRANDING */}
                <div className="flex items-center gap-3 border-b border-slate-800 p-5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-sm font-bold text-white">
                        CZ
                    </div>

                    <div className="min-w-0">
                        <h2 className="text-base font-semibold text-white">
                            Collab Zone
                        </h2>

                        <p className="text-xs text-slate-400">
                            Connect. Collaborate. Grow.
                        </p>
                    </div>
                </div>

                {/* DESKTOP NAVIGATION */}
                <nav className="flex-1 space-y-1 overflow-y-hidden p-3">
                    <p className="px-3.5 pb-3 pt-2 text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                        Workspace
                    </p>

                    {navigation.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === "/creator/overview"}
                            className={({ isActive }) =>
                                `flex items-center gap-3 rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors ${isActive
                                    ? "bg-indigo-600 text-white"
                                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                                }`
                            }
                        >
                            <span className="w-5 text-center text-lg">
                                {item.icon}
                            </span>

                            {item.label}
                        </NavLink>
                    ))}
                </nav>

                {/* SIDEBAR FOOTER */}
                <div className="space-y-3 border-t border-slate-800 p-4">

                    <div className="rounded-lg bg-slate-800/80 p-3 text-xs">
                        <div className="mb-1 flex items-center justify-between text-slate-300">
                            <span>Account Readiness</span>
                            <span className="font-semibold text-slate-400">
                                Not available
                            </span>
                        </div>

                        <p className="mt-1.5 text-slate-400">
                            Manage your Creator profile and account settings.
                        </p>
                    </div>

                    <Link
                        to="/creator/support"
                        className="flex items-center gap-2 px-2 py-1 text-xs text-slate-400 hover:text-white"
                    >
                        <span>ⓘ</span>
                        Support & Dispute Center
                    </Link>
                </div>
            </aside>

            {/* MOBILE MENU BACKDROP */}
            {menuOpen && (
                <button
                    type="button"
                    aria-label="Close navigation menu"
                    className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden"
                    onClick={() => setMenuOpen(false)}
                />
            )}

            {/* MOBILE MENU PANEL */}
            <div
                id="creator-mobile-menu"
                aria-hidden={!menuOpen}
                className={`fixed bottom-[calc(4.5rem+env(safe-area-inset-bottom))] left-0 right-0 z-50 px-3 transition-all duration-200 lg:hidden ${menuOpen
                        ? "visible translate-y-0 opacity-100"
                        : "invisible pointer-events-none translate-y-3 opacity-0"
                    }`}
            >
                <div className="overflow-hidden rounded-2xl bg-slate-900 text-white shadow-2xl">

                    {/* REMAINING NAVIGATION */}
                    <nav className="grid grid-cols-2 gap-2 p-3">
                        {remainingNavigation.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                end={item.path === "/creator/overview"}
                                onClick={() => setMenuOpen(false)}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition-colors ${isActive
                                        ? "bg-indigo-600 text-white"
                                        : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                                    }`
                                }
                            >
                                <span className="text-lg">{item.icon}</span>
                                <span className="truncate">{item.label}</span>
                            </NavLink>
                        ))}

                        <Link
                            to="/creator/support"
                            onClick={() => setMenuOpen(false)}
                            className="flex items-center gap-3 rounded-xl bg-slate-800 px-3 py-3 text-sm text-slate-300 hover:bg-slate-700"
                        >
                            <span className="text-lg">ⓘ</span>
                            Support
                        </Link>
                    </nav>

                    {/* ACCOUNT STATUS */}
                    <div className="border-t border-slate-800 p-4">
                        <div className="flex justify-between text-xs text-slate-300">
                            <span>Account Readiness</span>
                            <span className="text-slate-400">Not available</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* MOBILE BOTTOM NAVIGATION */}
            <nav className="fixed bottom-0 left-0 right-0 z-[60] rounded-t-xl border-t-2 border-slate-900 bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_15px_rgba(0,0,0,0.10)] lg:hidden">
                <div className="grid h-[4.5rem] grid-cols-5">

                    {mobileNavigation.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === "/creator/overview"}
                            onClick={() => setMenuOpen(false)}
                            className={({ isActive }) =>
                                `relative flex flex-col items-center justify-center gap-1 transition-colors ${isActive
                                    ? "text-indigo-600"
                                    : "text-slate-500 hover:text-slate-900"
                                }`
                            }
                        >
                            {({ isActive }) => (
                                <>
                                    <span className="text-xl leading-none">
                                        {item.icon}
                                    </span>

                                    <span
                                        className={`text-[10px] ${isActive ? "font-bold" : "font-medium"
                                            }`}
                                    >
                                        {item.label}
                                    </span>

                                    {isActive && (
                                        <span className="absolute top-0 h-0.5 w-8 rounded-full bg-indigo-600" />
                                    )}
                                </>
                            )}
                        </NavLink>
                    ))}

                    {/* MENU BUTTON */}
                    <button
                        type="button"
                        aria-expanded={menuOpen}
                        aria-controls="creator-mobile-menu"
                        aria-label={menuOpen ? "Close menu" : "Open menu"}
                        onClick={() => setMenuOpen((prev) => !prev)}
                        className={`flex flex-col items-center justify-center gap-1 transition-colors ${menuOpen ? "text-indigo-600" : "text-slate-500"
                            }`}
                    >
                        <span className="text-xl leading-none">
                            {menuOpen ? "×" : "☰"}
                        </span>

                        <span className="text-[10px] font-medium">
                            Menu
                        </span>
                    </button>
                </div>
            </nav>

            {/* MAIN SECTION */}
            <div className="flex min-h-screen flex-col lg:ml-64">

                {/* TOPBAR */}
                <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8">

                    {/* AUTHENTICATED creator PROFILE */}
                    <div className="flex min-w-0 items-center gap-3">
                        {creator.logoUrl ? (
                            <img
                                src={creator.logoUrl}
                                alt={`${creator.name} profile-image`}
                                className="h-9 w-9 rounded-lg object-cover"
                            />
                        ) : (
                            <div
                                aria-hidden="true"
                                className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-100 text-sm font-bold text-indigo-700"
                            >
                                {creator.name.charAt(0).toUpperCase()}
                            </div>
                        )}

                        <div className="min-w-0">
                            <h3 className="truncate text-sm font-semibold">
                                {creator.name}
                            </h3>

                            <p className="text-xs text-slate-400">
                                creator Workspace
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-4">

                        


                        {/* NOTIFICATIONS */}
                        <Link
                            to="/creator/notifications"
                            aria-label="Notifications"
                            className="relative flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100"
                        >
                            <span className="text-xl">🔔</span>

                            <span
                                aria-label="Unread notifications"
                                className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-red-500"
                            />
                        </Link>

                    </div>
                </header>

                {/* PAGE CONTENT */}
                <main className="mx-auto w-full max-w-[1600px] min-w-0 flex-1 p-4 pb-24 sm:p-6 lg:p-8 lg:pb-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

export default CreatorDashLayout;