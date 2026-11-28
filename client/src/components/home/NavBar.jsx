import { BriefcaseBusiness } from "lucide-react";

const Navbar = () => {
    return (
        <nav className="sticky top-0 z-50 border-b border-slate-100 bg-white/90 backdrop-blur-xl">

            <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

                {/* Logo */}
                <div className="flex items-center gap-2.5">

                    <div className="rounded-xl bg-indigo-600 p-2.5 text-white shadow-lg shadow-indigo-200">
                        <BriefcaseBusiness size={23} />
                    </div>

                    <h1 className="text-2xl font-extrabold tracking-tight">
                        Career<span className="text-indigo-600">Pilot</span>
                    </h1>

                </div>

                {/* Navigation */}
                <div className="hidden items-center gap-9 md:flex">

                    <a href="#" className="font-semibold text-indigo-600">Home</a>

                    <a href="#features" className="font-medium text-slate-600 transition hover:text-indigo-600">
                        Features
                    </a>

                    <a href="#how-it-works" className="font-medium text-slate-600 transition hover:text-indigo-600">
                        How It Works
                    </a>

                    <a href="#about" className="font-medium text-slate-600 transition hover:text-indigo-600">
                        About
                    </a>

                </div>

                {/* Buttons */}
                <div className="hidden items-center gap-5 md:flex">

                    <button className="font-semibold text-slate-700 transition hover:text-indigo-600">
                        Login
                    </button>

                    <button className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700">
                        Get Started
                    </button>

                </div>

                <button className="rounded-lg border border-slate-200 p-2 md:hidden">
                    ☰
                </button>

            </div>

        </nav>
    );
};

export default Navbar;