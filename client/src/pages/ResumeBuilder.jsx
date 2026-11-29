
import {
    FileText,
    Eye,
    Sparkles,
    Download,
    UserRound,
    Mail,
    Phone,
    MapPin,
    Globe
} from "lucide-react";
import toast from "react-hot-toast";
import { useState } from "react";





const GithubIcon = ({ size = 20, className = "" }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="currentColor"
        className={className}
        xmlns="http://www.w3.org/2000/svg"
    >
        <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.67-3.75-1.32-3.75-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.75 2.04 3.08 1.43.1-.71.39-1.2.7-1.48-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.62 5.23-5.11 5.51.4.35.75 1.03.75 2.08v3.1c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
);
const LinkedinIcon = ({ size = 20, className = "" }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="currentColor"
        className={className}
        xmlns="http://www.w3.org/2000/svg"
    >
        <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.45H4.97V9h2.96v9.45ZM6.45 7.71a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12 10.74h-2.96v-4.6c0-1.1-.02-2.51-1.53-2.51-1.53 0-1.77 1.2-1.77 2.43v4.68H9.23V9h2.84v1.29h.04c.4-.74 1.36-1.53 2.8-1.53 3 0 3.54 1.97 3.54 4.53v5.16Z" />
    </svg>
);




const ResumeBuilder = () => {
    const [activeSection, setActiveSection] = useState(null);

    const [personalInfo, setPersonalInfo] = useState({
        fullName: "",
        email: "",
        phone: "",
        location: "",
        linkedin: "",
        github: "",
        portfolio: ""
    });

    const [professionalSummary, setProfessionalSummary] = useState("");
    const [education, setEducation] = useState([]);

    const [educationForm, setEducationForm] = useState({
        degree: "",
        institution: "",
        fieldOfStudy: "",
        startYear: "",
        endYear: "",
        grade: ""
    });


    const handleChange = (e) => {

        setPersonalInfo({
            ...personalInfo,
            [e.target.name]: e.target.value
        });

    };

    const handleEducationChange = (e) => {
        setEducationForm({
            ...educationForm,
            [e.target.name]: e.target.value
        });
    };

    const handleAddEducation = () => {

        if (!educationForm.degree || !educationForm.institution) {
            toast.error("Please enter your degree and institution");
            return;
        }

        setEducation([...education, educationForm]);

        setEducationForm({
            degree: "",
            institution: "",
            fieldOfStudy: "",
            startYear: "",
            endYear: "",
            grade: ""
        });

        toast.success("Education added successfully!");
    };


    const personalFields = [
        {
            label: "Full Name",
            name: "fullName",
            placeholder: "Your full name",
            icon: UserRound,
            type: "text"
        },
        {
            label: "Email Address",
            name: "email",
            placeholder: "your@email.com",
            icon: Mail,
            type: "email"
        },
        {
            label: "Phone Number",
            name: "phone",
            placeholder: "+91 9876543210",
            icon: Phone,
            type: "tel"
        },
        {
            label: "Location",
            name: "location",
            placeholder: "City, Country",
            icon: MapPin,
            type: "text"
        },
        {
            label: "LinkedIn Profile",
            name: "linkedin",
            placeholder: "LinkedIn URL",
            icon: LinkedinIcon,
            type: "url"
        },
        {
            label: "GitHub Profile",
            name: "github",
            placeholder: "GitHub URL",
            icon: GithubIcon,
            type: "url"
        },
        {
            label: "Portfolio Website",
            name: "portfolio",
            placeholder: "Portfolio URL",
            icon: Globe,
            type: "url"
        }
    ];


    return (

        <div className="min-h-screen bg-slate-50 p-5 lg:p-8">

            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                <div>

                    <div className="mb-2 flex items-center gap-2">

                        <div className="rounded-lg bg-teal-50 p-2 text-teal-600">
                            <FileText size={20} />
                        </div>

                        <span className="text-sm font-semibold text-teal-600">
                            CareerPilot Tools
                        </span>

                    </div>

                    <h1 className="font-heading text-3xl font-bold text-slate-900">
                        Resume Builder
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        Create a professional resume that gets you noticed.
                    </p>

                </div>


                <button
                    type="button"
                    className="flex items-center justify-center gap-2 rounded-xl bg-brand-navy px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-slate-800"
                >

                    <Download size={17} />

                    Download PDF

                </button>

            </div>



            <div className="grid grid-cols-1 gap-8 xl:grid-cols-2">


                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">


                    <div className="mb-7 flex items-center justify-between">

                        <div>

                            <h2 className="text-xl font-bold text-slate-900">
                                Resume Details
                            </h2>

                            <p className="mt-1 text-sm text-slate-500">
                                Add your professional information.
                            </p>

                        </div>

                        <div className="rounded-xl bg-teal-50 p-3 text-teal-600">
                            <Sparkles size={20} />
                        </div>

                    </div>



                    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">


                        <div className="mb-5 flex items-center gap-3">

                            <div className="rounded-xl bg-teal-50 p-3 text-teal-600">
                                <UserRound size={20} />
                            </div>

                            <div>

                                <h3 className="font-bold text-slate-900">
                                    Personal Information
                                </h3>

                                <p className="text-xs text-slate-500">
                                    Add your contact and profile details.
                                </p>

                            </div>

                        </div>



                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                            {personalFields.map((field) => {

                                const Icon = field.icon;

                                return (

                                    <div
                                        key={field.name}
                                        className={field.name === "portfolio" ? "sm:col-span-2" : ""}
                                    >

                                        <label className="mb-2 block text-xs font-semibold text-slate-600">
                                            {field.label}
                                        </label>


                                        <div className="relative">

                                            <Icon
                                                size={17}
                                                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                                            />

                                            <input
                                                type={field.type}
                                                name={field.name}
                                                value={personalInfo[field.name]}
                                                onChange={handleChange}
                                                placeholder={field.placeholder}
                                                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm outline-none transition-all focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-500/10"
                                            />

                                        </div>

                                    </div>

                                );

                            })}

                        </div>

                    </div>



                    <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">


                        <div className="mb-5 flex items-center gap-3">

                            <div className="rounded-xl bg-sky-50 p-3 text-sky-600">
                                <FileText size={20} />
                            </div>

                            <div>

                                <h3 className="font-bold text-slate-900">
                                    Professional Summary
                                </h3>

                                <p className="text-xs text-slate-500">
                                    Introduce yourself professionally.
                                </p>

                            </div>

                        </div>


                        <textarea
                            value={professionalSummary}
                            onChange={(e) => setProfessionalSummary(e.target.value)}
                            placeholder="Write a short professional summary about yourself..."
                            rows={5}
                            maxLength={500}
                            className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition-all focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-500/10"
                        />

                        <div className="mt-2 flex items-center justify-between">

                            <span className="text-xs text-slate-400">
                                Keep it clear and professional.
                            </span>

                            <span className="text-xs font-medium text-slate-500">
                                {professionalSummary.length}/500
                            </span>

                        </div>

                    </div>


                    <div className="mt-6 space-y-3">

                        {["Education", "Work Experience", "Skills", "Projects"].map((section) => (

                            <div
                                key={section}
                                className="overflow-hidden rounded-xl border border-slate-200 transition hover:border-teal-400"
                            >

                                <button
                                    type="button"
                                    onClick={() =>
                                        setActiveSection(
                                            activeSection === section ? null : section
                                        )
                                    }
                                    className="flex w-full items-center justify-between p-4 text-left hover:bg-teal-50/30"
                                >

                                    <div>
                                        <h3 className="font-semibold text-slate-800">
                                            {section}
                                        </h3>

                                        <p className="mt-1 text-xs text-slate-500">
                                            Add your {section.toLowerCase()} details.
                                        </p>
                                    </div>

                                    <span className="text-xl text-teal-600">
                                        {activeSection === section ? "−" : "+"}
                                    </span>

                                </button>

                                {activeSection === section && (
                                    <div className="border-t border-slate-200 p-4">

                                        {section === "Education" && (
                                            <div className="space-y-4">

                                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                                                    {[
                                                        { label: "Degree", name: "degree", placeholder: "e.g. BCA" },
                                                        { label: "Institution", name: "institution", placeholder: "College name" },
                                                        { label: "Field of Study", name: "fieldOfStudy", placeholder: "Computer Applications" },
                                                        { label: "Start Year", name: "startYear", placeholder: "2023" },
                                                        { label: "End Year", name: "endYear", placeholder: "2026" },
                                                        { label: "Grade / CGPA", name: "grade", placeholder: "e.g. 7.5 CGPA" }
                                                    ].map((field) => (

                                                        <div key={field.name}>

                                                            <label className="mb-2 block text-xs font-semibold text-slate-600">
                                                                {field.label}
                                                            </label>

                                                            <input
                                                                type="text"
                                                                name={field.name}
                                                                value={educationForm[field.name]}
                                                                onChange={handleEducationChange}
                                                                placeholder={field.placeholder}
                                                                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-500/10"
                                                            />

                                                        </div>

                                                    ))}

                                                </div>

                                                <button
                                                    type="button"
                                                    onClick={handleAddEducation}
                                                    className="w-full rounded-xl bg-brand-navy px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                                                >
                                                    + Add Education
                                                </button>

                                            </div>
                                        )}

                                        {section === "Work Experience" && (
                                            <p className="text-sm text-slate-600">
                                                Work Experience form will appear here.
                                            </p>
                                        )}

                                        {section === "Skills" && (
                                            <p className="text-sm text-slate-600">
                                                Skills form will appear here.
                                            </p>
                                        )}

                                        {section === "Projects" && (
                                            <p className="text-sm text-slate-600">
                                                Projects form will appear here.
                                            </p>
                                        )}

                                    </div>
                                )}

                            </div>

                        ))}

                    </div>

                </div>



                <div className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm xl:sticky xl:top-6">


                    <div className="mb-6 flex items-center justify-between">

                        <div>

                            <h2 className="text-xl font-bold text-slate-900">
                                Live Preview
                            </h2>

                            <p className="mt-1 text-sm text-slate-500">
                                Preview your resume while editing.
                            </p>

                        </div>

                        <div className="rounded-xl bg-sky-50 p-3 text-sky-600">
                            <Eye size={20} />
                        </div>

                    </div>



                    <div className="min-h-[750px] w-full min-w-0 overflow-hidden rounded-lg border border-slate-200 bg-white p-6 shadow-sm sm:p-8">


                        <div className="mb-6 border-b-2 border-teal-500 pb-5 text-center">


                            <h1 className="text-2xl font-extrabold tracking-wide text-slate-900">
                                {personalInfo.fullName || "YOUR NAME"}
                            </h1>


                            <div className="mt-3 flex flex-wrap justify-center gap-x-3 gap-y-2 text-xs text-slate-500">

                                {personalInfo.email && (
                                    <span>{personalInfo.email}</span>
                                )}

                                {personalInfo.phone && (
                                    <span>{personalInfo.phone}</span>
                                )}

                                {personalInfo.location && (
                                    <span>{personalInfo.location}</span>
                                )}

                            </div>


                            <div className="mt-3 flex flex-wrap justify-center gap-3 text-xs font-medium text-teal-700">

                                {personalInfo.linkedin && (
                                    <a
                                        href={personalInfo.linkedin.startsWith("http")
                                            ? personalInfo.linkedin
                                            : `https://${personalInfo.linkedin}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="hover:underline"
                                    >
                                        LinkedIn
                                    </a>
                                )}

                                {personalInfo.github && (
                                    <a
                                        href={personalInfo.github.startsWith("http")
                                            ? personalInfo.github
                                            : `https://${personalInfo.github}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="hover:underline"
                                    >
                                        GitHub
                                    </a>
                                )}

                                {personalInfo.portfolio && (
                                    <a
                                        href={personalInfo.portfolio.startsWith("http")
                                            ? personalInfo.portfolio
                                            : `https://${personalInfo.portfolio}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="hover:underline"
                                    >
                                        Portfolio
                                    </a>
                                )}

                            </div>


                        </div>



                        {/* Professional Summary Preview */}
                        <section className="mb-6 ">

                            <h3 className="border-b border-slate-300 pb-2 text-sm font-bold uppercase tracking-wider text-teal-700">
                                Professional Summary
                            </h3>

                            <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-6 text-slate-600">
                                {professionalSummary || "Your professional summary will appear here."}
                            </p>

                        </section>



                        {/* Education Preview */}
                        <section className="mb-6">

                            {education.length > 0 ? (

                                <div className="mt-3 space-y-4">

                                    {education.map((item, index) => (

                                        <div key={index}>

                                            <h4 className="text-sm font-bold text-slate-800">
                                                {item.degree}
                                            </h4>

                                            <p className="text-sm text-slate-600">
                                                {item.institution}
                                                {item.fieldOfStudy && ` | ${item.fieldOfStudy}`}
                                            </p>

                                            <p className="text-xs text-slate-500">
                                                {item.startYear} {item.startYear && item.endYear && "–"} {item.endYear}
                                                {item.grade && ` | ${item.grade}`}
                                            </p>

                                        </div>

                                    ))}

                                </div>

                            ) : (

                                <p className="mt-3 text-sm text-slate-400">
                                    Your education details will appear here.
                                </p>

                            )}

                        </section>



                        {/* Experience Preview */}
                        <section className="mb-6">

                            <h3 className="border-b border-slate-300 pb-2 text-sm font-bold uppercase tracking-wider text-teal-700">
                                Experience
                            </h3>

                            <p className="mt-3 text-sm text-slate-400">
                                Your work experience will appear here.
                            </p>

                        </section>



                        {/* Skills Preview */}
                        <section className="mb-6">

                            <h3 className="border-b border-slate-300 pb-2 text-sm font-bold uppercase tracking-wider text-teal-700">
                                Skills
                            </h3>

                            <p className="mt-3 text-sm text-slate-400">
                                Your skills will appear here.
                            </p>

                        </section>



                        {/* Projects Preview */}
                        <section>

                            <h3 className="border-b border-slate-300 pb-2 text-sm font-bold uppercase tracking-wider text-teal-700">
                                Projects
                            </h3>

                            <p className="mt-3 text-sm text-slate-400">
                                Your project details will appear here.
                            </p>

                        </section>


                    </div>

                </div>

            </div>

        </div>

    );

};


export default ResumeBuilder;
