import { useState } from "react";
import {
    BriefcaseBusiness,
    Menu,
    X,
    ArrowUpRight,
    UserRound,
} from "lucide-react";

import { Link } from "react-router-dom";

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    const navLinks = [
        { name: "Home", href: "#" },
        { name: "Features", href: "#features" },
        { name: "How It Works", href: "#how-it-works" },
        { name: "About", href: "#about" },
    ];

    return (
        <nav className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl">

            <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">

                {/* Logo */}
                <a href="#" className="flex items-center gap-3">
                    <div className="rounded-xl bg-brand-navy p-2.5 text-brand-teal shadow-lg shadow-slate-900/10">
                        <BriefcaseBusiness size={23} strokeWidth={2.2} />
                    </div>

                    <h1 className="font-heading text-2xl font-extrabold tracking-tight text-brand-navy">
                        Career<span className="text-brand-teal">Pilot</span>
                        <span className="ml-1 align-top text-xs font-semibold text-brand-muted">
                            AI
                        </span>
                    </h1>
                </a>

                {/* Desktop Navigation */}
                <div className="hidden items-center gap-9 md:flex">
                    {navLinks.map((link, index) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className={`text-sm font-semibold transition duration-300 hover:text-brand-teal ${index === 0
                                    ? "text-brand-teal"
                                    : "text-slate-600"
                                }`}
                        >
                            {link.name}
                        </a>
                    ))}
                </div>

                {/* Desktop Buttons */}
                <div className="hidden items-center gap-5 md:flex">

                    <Link
                        to="/login"
                        className="text-sm font-semibold text-slate-700 transition hover:text-brand-teal"
                    >
                        Login
                    </Link>

                    {/* Profile Icon */}
                    <Link
                        to="/profile"
                        title="My Profile"
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-brand-navy transition hover:border-brand-teal hover:bg-teal-50 hover:text-brand-teal"
                    >
                        <UserRound size={20} />
                    </Link>

                    {/* Register Button */}
                    <Link
                        to="/register"
                        className="group inline-flex items-center gap-2 rounded-xl bg-brand-navy px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/10 transition duration-300 hover:-translate-y-0.5 hover:bg-brand-teal hover:text-brand-navy"
                    >
                        Register

                        <ArrowUpRight
                            size={17}
                            className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                    </Link>

                </div>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="rounded-xl border border-slate-200 p-2.5 text-brand-navy transition hover:border-brand-teal md:hidden"
                    aria-label="Toggle navigation menu"
                    aria-expanded={menuOpen}
                >
                    {menuOpen ? <X size={22} /> : <Menu size={22} />}
                </button>

            </div>

            {/* Mobile Navigation */}
            {menuOpen && (
                <div className="border-t border-slate-200 bg-white px-6 py-6 shadow-xl md:hidden">

                    <div className="flex flex-col gap-5">

                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={() => setMenuOpen(false)}
                                className="font-semibold text-slate-700 transition hover:text-brand-teal"
                            >
                                {link.name}
                            </a>
                        ))}

                        <hr className="border-slate-200" />

                        <Link
                            to="/login"
                            onClick={() => setMenuOpen(false)}
                            className="font-semibold text-slate-700"
                        >
                            Login
                        </Link>

                        <Link
                            to="/profile"
                            onClick={() => setMenuOpen(false)}
                            className="flex items-center gap-2 font-semibold text-slate-700"
                        >
                            <UserRound size={19} />
                            My Profile
                        </Link>

                        <Link
                            to="/register"
                            onClick={() => setMenuOpen(false)}
                            className="rounded-xl bg-brand-navy px-5 py-3 text-center font-semibold text-white transition hover:bg-brand-teal hover:text-brand-navy"
                        >
                            Create Account
                        </Link>

                    </div>

                </div>
            )}

        </nav>
    );
};

export default Navbar;