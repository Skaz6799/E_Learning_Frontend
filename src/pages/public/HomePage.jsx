import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { courseApi } from "../../api/courseApi";
import CourseCard from "../../components/course/CourseCard";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import {
  BookOpen,
  Award,
  Video,
  Users,
  CheckCircle,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

export const HomePage = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Tech stack items matching slide 10's tech collage banner
  const techLogos = [
    { name: "Pascal", color: "text-blue-600 bg-blue-50" },
    { name: "Node.js", color: "text-emerald-600 bg-emerald-50" },
    { name: "PHP", color: "text-indigo-600 bg-indigo-50" },
    { name: "VS Code", color: "text-sky-600 bg-sky-50" },
    { name: ".NET", color: "text-purple-600 bg-purple-50" },
    { name: "Angular", color: "text-red-600 bg-red-50" },
    { name: "JavaScript", color: "text-amber-500 bg-amber-50" },
    { name: "C", color: "text-blue-800 bg-blue-50" },
    { name: "Rails", color: "text-rose-600 bg-rose-50" },
    { name: "TypeScript", color: "text-sky-700 bg-sky-50" },
    { name: "Python", color: "text-yellow-600 bg-yellow-50" },
    { name: "C++", color: "text-blue-700 bg-blue-50" },
    { name: "HTML5", color: "text-orange-600 bg-orange-50" },
    { name: "Java", color: "text-rose-700 bg-rose-50" },
  ];

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const data = await courseApi.getAllCourses({ limit: 6 });
        if (data.success) {
          setCourses(data.courses || []);
        }
      } catch (err) {
        console.error("Error fetching courses", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  return (
    <div className="space-y-16 pb-16">
      {/* HERO SECTION WITH TECH COLLAGE (Matching Slide 10) */}
      <section className="bg-gradient-to-b from-sky-50/70 via-white to-slate-50 pt-8 pb-14 border-b border-slate-200">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-100/80 border border-amber-300 text-amber-900 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              MERN Stack Capstone E-Learning Platform
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Master High-Demand Skills with{" "}
              <span className="text-sky-700">PERFECT</span>{" "}
              <span className="text-amber-500">LEARN</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Empowering learners, faculties, and administrators with a modern, full-stack learning management system. Access recorded sessions, live discussions, quizzes, and course certifications.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/courses"
                className="bg-sky-600 hover:bg-sky-700 text-white font-semibold px-6 py-3 rounded-xl shadow-lg hover:shadow-sky-200 flex items-center gap-2 transition"
              >
                Explore Courses <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/login"
                className="bg-white hover:bg-slate-50 text-slate-700 font-semibold px-6 py-3 rounded-xl border border-slate-300 shadow-sm transition"
              >
                Sign In to Portal
              </Link>
            </div>
          </div>

          {/* Tech Collage Grid Banner (Matching Slide 10 screenshot) */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-200/80 max-w-5xl mx-auto">
            <div className="text-center text-xs font-bold uppercase tracking-widest text-slate-400 mb-6">
              Empowering industry-standard curriculum & technologies
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3 sm:gap-4">
              {techLogos.map((tech, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-xl border border-slate-200/60 flex flex-col items-center justify-center gap-1 font-bold text-sm shadow-xs hover:scale-105 hover:shadow-md transition-all duration-200 ${tech.color}`}
                >
                  <span className="text-base">⚡</span>
                  <span>{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURE PILLARS */}
      <section className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-7 rounded-2xl border border-slate-200/80 shadow-sm space-y-3 hover:border-sky-300 transition">
            <div className="w-12 h-12 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center font-bold">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-slate-800">Rich Course Library</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Video chapters, reading resources, downloadable presentations, and structured curriculum taught by expert faculty.
            </p>
          </div>

          <div className="bg-white p-7 rounded-2xl border border-slate-200/80 shadow-sm space-y-3 hover:border-amber-300 transition">
            <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-slate-800">Collaborative Group Chat</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Connect directly with faculty mentors and peer learners in live discussion channels for troubleshooting and study groups.
            </p>
          </div>

          <div className="bg-white p-7 rounded-2xl border border-slate-200/80 shadow-sm space-y-3 hover:border-emerald-300 transition">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-slate-800">Quizzes & Progress Tracking</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Interactive assessments, automatic evaluation, instant passing scores, and clear tracking of course completion progress.
            </p>
          </div>
        </div>
      </section>

      {/* FEATURED COURSES SECTION */}
      <section className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Featured Learning Programs
            </h2>
            <p className="text-slate-500 text-sm mt-1">
              Top curated courses to kickstart your tech journey
            </p>
          </div>
          <Link
            to="/courses"
            className="text-sky-600 hover:text-sky-700 font-semibold text-sm flex items-center gap-1 group"
          >
            View All Courses{" "}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {loading ? (
          <LoadingSpinner text="Loading courses..." />
        ) : courses.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-slate-200">
            <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-slate-700 font-bold text-lg">No courses published yet</h3>
            <p className="text-slate-400 text-sm mt-1">
              Sign in as Admin or Faculty to publish courses with chapters!
            </p>
            <div className="mt-4">
              <Link
                to="/login"
                className="bg-sky-600 text-white px-5 py-2 rounded-xl text-sm font-semibold inline-block"
              >
                Go to Login
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <CourseCard key={course._id} course={course} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default HomePage;
