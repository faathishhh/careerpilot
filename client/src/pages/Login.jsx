import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    Mail,
    Lock,
    ArrowRight,
    BriefcaseBusiness,
    Eye,
    EyeOff,
} from "lucide-react";
import toast from "react-hot-toast";

import API from "../api/axios";

const Login = () => {
    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.email || !formData.password) {
            return toast.error("Please fill in all fields");
        }

        try {
            setLoading(true);

            const response = await API.post("/login", formData);

            if (response.data.success) {
                toast.success("Login successful!");

                navigate("/dashboard");
            }
        } catch (error) {
            toast.error(
                error.response?.data?.message || "Login failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#0B1220] flex items-center justify-center px-4 py-10">

            <div className="w-full max-w-6xl grid lg:grid-cols-2 bg-white rounded-3xl overflow-hidden shadow-2xl">


                <div className="hidden lg:flex flex-col justify-between bg-[#0B1220] text-white p-12 relative overflow-hidden">

                    <div className="absolute w-80 h-80 bg-[#14B8A6]/20 blur-[100px] rounded-full -top-20 -right-20"></div>

                    <div className="relative z-10">

                        <Link to="/" className="flex items-center gap-3">

                            <div className="w-11 h-11 bg-[#14B8A6] rounded-xl flex items-center justify-center">
                                <BriefcaseBusiness size={24} className="text-[#0B1220]" />
                            </div>

                            <span className="text-2xl font-extrabold">
                                Career<span className="text-[#14B8A6]">Pilot</span>
                            </span>

                        </Link>

                    </div>

                    <div className="relative z-10">

                        <span className="text-[#14B8A6] font-semibold text-sm tracking-widest uppercase">
                            Welcome Back
                        </span>

                        <h1 className="text-5xl font-extrabold leading-tight mt-5 mb-6">
                            Your next career move starts here.
                        </h1>

                        <p className="text-slate-400 text-lg leading-relaxed">
                            Continue your journey with AI-powered career tools.
                            Track opportunities, improve your resume and prepare
                            for your dream job.
                        </p>

                        <div className="mt-10 flex items-center gap-3">

                            <div className="flex -space-x-3">
                                <div className="w-10 h-10 rounded-full bg-teal-500 border-2 border-[#0B1220]"></div>
                                <div className="w-10 h-10 rounded-full bg-sky-500 border-2 border-[#0B1220]"></div>
                                <div className="w-10 h-10 rounded-full bg-indigo-500 border-2 border-[#0B1220]"></div>
                            </div>

                            <p className="text-sm text-slate-400">
                                Build your future with CareerPilot
                            </p>

                        </div>

                    </div>

                    <p className="relative z-10 text-sm text-slate-500">
                        © 2026 CareerPilot. All rights reserved.
                    </p>

                </div>



                <div className="flex items-center justify-center p-8 sm:p-12 lg:p-16">

                    <div className="w-full max-w-md">

                        <div className="lg:hidden flex items-center gap-3 mb-10">

                            <div className="w-11 h-11 bg-[#14B8A6] rounded-xl flex items-center justify-center">
                                <BriefcaseBusiness size={24} className="text-[#0B1220]" />
                            </div>

                            <span className="text-2xl font-extrabold text-[#0B1220]">
                                Career<span className="text-[#14B8A6]">Pilot</span>
                            </span>

                        </div>


                        <div className="mb-8">

                            <h2 className="text-3xl font-extrabold text-[#0B1220]">
                                Welcome back!
                            </h2>

                            <p className="text-slate-500 mt-2">
                                Sign in to continue your career journey.
                            </p>

                        </div>


                        <form onSubmit={handleSubmit} className="space-y-5">


                            <div>

                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    Email Address
                                </label>

                                <div className="relative">

                                    <Mail
                                        size={19}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                    />

                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="Enter your email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-slate-200 outline-none focus:border-[#14B8A6] focus:ring-4 focus:ring-[#14B8A6]/10 transition"
                                    />

                                </div>

                            </div>



                            <div>

                                <div className="flex justify-between items-center mb-2">

                                    <label className="text-sm font-semibold text-slate-700">
                                        Password
                                    </label>

                                    <button
                                        type="button"
                                        className="text-sm font-semibold text-[#14B8A6] hover:text-teal-700"
                                        onClick={() => toast("Password reset will be available soon.")}
                                    >
                                        Forgot password?
                                    </button>

                                </div>

                                <div className="relative">

                                    <Lock
                                        size={19}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                    />

                                    <input
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        placeholder="Enter your password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        required
                                        className="w-full pl-12 pr-12 py-3.5 rounded-xl border border-slate-200 outline-none focus:border-[#14B8A6] focus:ring-4 focus:ring-[#14B8A6]/10 transition"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                                    >
                                        {showPassword ? (
                                            <EyeOff size={19} />
                                        ) : (
                                            <Eye size={19} />
                                        )}
                                    </button>

                                </div>

                            </div>



                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full flex items-center justify-center gap-2 bg-[#0B1220] hover:bg-[#14B8A6] hover:text-[#0B1220] text-white font-bold py-4 rounded-xl transition-all duration-300 disabled:opacity-60"
                            >
                                {loading ? "Signing in..." : "Sign In"}

                                {!loading && <ArrowRight size={19} />}

                            </button>

                        </form>


                        <div className="relative my-8">

                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-slate-200"></div>
                            </div>

                            <div className="relative flex justify-center">
                                <span className="bg-white px-4 text-sm text-slate-400">
                                    New to CareerPilot?
                                </span>
                            </div>

                        </div>


                        <Link
                            to="/register"
                            className="w-full flex items-center justify-center border border-slate-200 hover:border-[#14B8A6] text-[#0B1220] font-bold py-3.5 rounded-xl transition"
                        >
                            Create an Account
                        </Link>


                        <p className="text-center text-xs text-slate-400 mt-8">
                            By signing in, you agree to our Terms of Service and Privacy Policy.
                        </p>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default Login;