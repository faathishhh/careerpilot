import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Mail, Lock, ArrowRight, BriefcaseBusiness } from "lucide-react";
import toast from "react-hot-toast";

import API from "../api/axios";

const Register = () => {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            return toast.error("Passwords do not match");
        }

        if (formData.password.length < 8) {
            return toast.error("Password must contain at least 8 characters");
        }

        try {
            setLoading(true);

            const { confirmPassword, ...userData } = formData;

            const response = await API.post("/register", userData);

            if (response.data.success) {
                toast.success("Account created successfully!");

                setTimeout(() => {
                    navigate("/login");
                }, 1000);
            }

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Registration failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-brand-background flex items-center justify-center px-5 py-12">

            <div className="grid w-full max-w-6xl overflow-hidden rounded-3xl bg-white shadow-xl lg:grid-cols-2">


                <div className="relative hidden flex-col justify-between overflow-hidden bg-brand-navy p-12 text-white lg:flex">

                    <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-brand-teal/20 blur-3xl"></div>

                    <div className="absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-brand-sky/20 blur-3xl"></div>

                    <Link to="/" className="relative z-10 flex items-center gap-3">
                        <div className="rounded-xl bg-brand-teal p-2.5">
                            <BriefcaseBusiness size={25} />
                        </div>

                        <span className="font-heading text-2xl font-extrabold">
                            CareerPilot
                        </span>
                    </Link>

                    <div className="relative z-10">

                        <span className="mb-5 inline-block rounded-full border border-brand-teal/40 bg-brand-teal/10 px-4 py-2 text-sm font-semibold text-brand-teal">
                            Your Career Starts Here
                        </span>

                        <h1 className="mb-6 font-heading text-5xl font-extrabold leading-tight">
                            Build Your Future.
                            <span className="block text-brand-teal">
                                Own Your Career.
                            </span>
                        </h1>

                        <p className="max-w-md text-lg leading-8 text-slate-300">
                            Create your account and unlock AI-powered tools
                            to build your resume, discover opportunities
                            and prepare for your dream job.
                        </p>

                    </div>

                    <p className="relative z-10 text-sm text-slate-400">
                        © 2026 CareerPilot. All rights reserved.
                    </p>

                </div>



                <div className="flex items-center justify-center px-6 py-12 sm:px-12">

                    <div className="w-full max-w-md">

                        <Link to="/" className="mb-10 flex items-center gap-2 lg:hidden">
                            <BriefcaseBusiness className="text-brand-teal" size={28} />
                            <span className="font-heading text-xl font-extrabold text-brand-navy">
                                CareerPilot
                            </span>
                        </Link>

                        <div className="mb-8">

                            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-brand-teal">
                                Get Started
                            </p>

                            <h2 className="font-heading text-3xl font-extrabold text-brand-navy">
                                Create your account
                            </h2>

                            <p className="mt-3 text-sm text-brand-muted">
                                Start your journey towards your dream career.
                            </p>

                        </div>


                        <form onSubmit={handleSubmit} className="space-y-5">


                            <div>
                                <label className="mb-2 block text-sm font-semibold text-brand-text">
                                    Full Name
                                </label>

                                <div className="flex items-center rounded-xl border border-brand-border px-4 transition focus-within:border-brand-teal focus-within:ring-2 focus-within:ring-brand-teal/10">

                                    <User size={19} className="text-brand-muted" />

                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="Enter your full name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="w-full bg-transparent px-3 py-3.5 text-sm outline-none"
                                    />

                                </div>
                            </div>



                            <div>
                                <label className="mb-2 block text-sm font-semibold text-brand-text">
                                    Email Address
                                </label>

                                <div className="flex items-center rounded-xl border border-brand-border px-4 transition focus-within:border-brand-teal focus-within:ring-2 focus-within:ring-brand-teal/10">

                                    <Mail size={19} className="text-brand-muted" />

                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="you@example.com"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="w-full bg-transparent px-3 py-3.5 text-sm outline-none"
                                    />

                                </div>
                            </div>



                            <div>
                                <label className="mb-2 block text-sm font-semibold text-brand-text">
                                    Password
                                </label>

                                <div className="flex items-center rounded-xl border border-brand-border px-4 transition focus-within:border-brand-teal focus-within:ring-2 focus-within:ring-brand-teal/10">

                                    <Lock size={19} className="text-brand-muted" />

                                    <input
                                        type="password"
                                        name="password"
                                        placeholder="Minimum 8 characters"
                                        value={formData.password}
                                        onChange={handleChange}
                                        required
                                        className="w-full bg-transparent px-3 py-3.5 text-sm outline-none"
                                    />

                                </div>
                            </div>



                            <div>
                                <label className="mb-2 block text-sm font-semibold text-brand-text">
                                    Confirm Password
                                </label>

                                <div className="flex items-center rounded-xl border border-brand-border px-4 transition focus-within:border-brand-teal focus-within:ring-2 focus-within:ring-brand-teal/10">

                                    <Lock size={19} className="text-brand-muted" />

                                    <input
                                        type="password"
                                        name="confirmPassword"
                                        placeholder="Confirm your password"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                        required
                                        className="w-full bg-transparent px-3 py-3.5 text-sm outline-none"
                                    />

                                </div>
                            </div>



                            <button
                                type="submit"
                                disabled={loading}
                                className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-navy py-4 font-semibold text-white transition hover:bg-brand-teal disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {loading ? "Creating Account..." : "Create Account"}

                                {!loading && <ArrowRight size={19} />}
                            </button>

                        </form>


                        <p className="mt-7 text-center text-sm text-brand-muted">
                            Already have an account?

                            <Link
                                to="/login"
                                className="ml-1 font-bold text-brand-teal hover:underline"
                            >
                                Sign in
                            </Link>
                        </p>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default Register;