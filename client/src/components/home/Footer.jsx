import {
    BriefcaseBusiness,
    ArrowUpRight,
    Sparkles,
    Mail,
    ArrowRight,
} from "lucide-react";

import {
    FaGithub,
    FaLinkedin,
    FaTwitter,
} from "react-icons/fa";


const Footer = () => {

    const footerLinks = [
        {
            title: "Product",
            links: [
                "Features",
                "AI Resume Analyzer",
                "Job Tracker",
                "Interview Prep",
            ],
        },
        {
            title: "Explore",
            links: [
                "About Us",
                "How It Works",
                "Career Resources",
                "Contact",
            ],
        },
        {
            title: "Account",
            links: [
                "Sign In",
                "Create Account",
                "My Dashboard",
            ],
        },
    ];


    const socialLinks = [
        { icon: FaGithub, label: "GitHub" },
        { icon: FaLinkedin, label: "LinkedIn" },
        { icon: FaTwitter, label: "Twitter" },
    ];


    return (
        <footer className="bg-slate-950 px-6 pt-16 text-white lg:px-20">

            <div className="mx-auto max-w-7xl">

                {/* Main Footer */}
                <div className="grid gap-12 border-b border-white/10 pb-14 md:grid-cols-2 lg:grid-cols-5">

                    {/* Brand Section */}
                    <div className="lg:col-span-2">

                        <a href="#" className="inline-flex items-center gap-2">

                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600">
                                <BriefcaseBusiness size={22} />
                            </div>

                            <h2 className="text-2xl font-bold tracking-tight">
                                Career<span className="text-indigo-400">Pilot</span>
                            </h2>

                        </a>


                        <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
                            Navigate your career. Discover your potential.
                            CareerPilot brings intelligent career tools and
                            personalized guidance together in one place.
                        </p>


                        {/* Social Media */}
                        <div className="mt-7 flex gap-3">

                            {socialLinks.map(({ icon: Icon, label }) => (

                                <a
                                    key={label}
                                    href="#"
                                    aria-label={label}
                                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-slate-400 transition duration-300 hover:-translate-y-1 hover:border-indigo-500 hover:bg-indigo-600 hover:text-white"
                                >
                                    <Icon size={19} />
                                </a>

                            ))}

                        </div>

                    </div>


                    {/* Footer Navigation */}
                    {footerLinks.map((section) => (

                        <div key={section.title}>

                            <h3 className="mb-5 text-sm font-bold text-white">
                                {section.title}
                            </h3>

                            <ul className="space-y-4">

                                {section.links.map((link) => (

                                    <li key={link}>

                                        <a
                                            href="#"
                                            className="group inline-flex items-center gap-1 text-sm text-slate-400 transition hover:text-indigo-400"
                                        >
                                            {link}

                                            <ArrowUpRight
                                                size={13}
                                                className="opacity-0 transition group-hover:opacity-100"
                                            />

                                        </a>

                                    </li>

                                ))}

                            </ul>

                        </div>

                    ))}

                </div>


                {/* Newsletter Section */}
                <div className="flex flex-col gap-6 border-b border-white/10 py-10 md:flex-row md:items-center md:justify-between">

                    <div>

                        <div className="flex items-center gap-2">

                            <Sparkles
                                size={18}
                                className="text-indigo-400"
                            />

                            <h3 className="text-lg font-semibold">
                                Stay Ahead in Your Career
                            </h3>

                        </div>

                        <p className="mt-2 text-sm text-slate-400">
                            Get career tips and updates delivered to your inbox.
                        </p>

                    </div>


                    {/* Newsletter Form */}
                    <form
                        onSubmit={(e) => e.preventDefault()}
                        className="flex w-full max-w-md gap-2"
                    >

                        <div className="flex flex-1 items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4">

                            <Mail
                                size={18}
                                className="shrink-0 text-slate-500"
                            />

                            <input
                                type="email"
                                placeholder="Enter your email"
                                required
                                className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-slate-500"
                            />

                        </div>


                        <button
                            type="submit"
                            className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold transition hover:bg-indigo-500"
                        >
                            Subscribe

                            <ArrowRight size={16} />

                        </button>

                    </form>

                </div>


                {/* Bottom Footer */}
                <div className="flex flex-col items-center justify-between gap-4 py-7 text-center md:flex-row md:text-left">

                    <p className="text-sm text-slate-500">
                        © 2026 CareerPilot. All rights reserved.
                    </p>


                    <div className="flex gap-6 text-sm text-slate-500">

                        <a
                            href="#"
                            className="transition hover:text-white"
                        >
                            Privacy Policy
                        </a>

                        <a
                            href="#"
                            className="transition hover:text-white"
                        >
                            Terms of Service
                        </a>

                    </div>


                    <p className="text-sm text-slate-500">
                        Built with{" "}
                        <span className="text-indigo-400">♥</span>
                        {" "}for your future.
                    </p>

                </div>

            </div>

        </footer>
    );
};


export default Footer;