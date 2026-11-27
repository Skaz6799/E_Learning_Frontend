import React from "react";
import { Newspaper, Bell, Calendar, Sparkles } from "lucide-react";

export const NewsPage = () => {
  const articles = [
    {
      id: 1,
      title: "LearnEase Pro 2.0 Launched with Interactive Quiz Engine & Live Chat",
      date: "November 2026",
      category: "Platform Update",
      summary:
        "We are thrilled to roll out new real-time collaborative discussion channels, structured chapter uploads, and automated quiz evaluation for all faculties and learners.",
    },
    {
      id: 2,
      title: "New MERN Stack & Cloud Computing Curriculum Available",
      date: "November 2026",
      category: "New Courses",
      summary:
        "Master React 18, Express 5, Node.js, MongoDB Atlas, and secure JWT authentication with hands-on capstone projects guided by seasoned mentors.",
    },
    {
      id: 3,
      title: "Upcoming Live Tech Webinar: Scalable Web Architectures",
      date: "December 2026",
      category: "Webinar",
      summary:
        "Join our senior engineering leads as they discuss asynchronous workflows, rate limiting, and building resilient API microservices.",
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold uppercase mb-2">
          <Newspaper className="w-3.5 h-3.5" />
          News & Updates
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900">
          PERFECT LEARN Announcements
        </h1>
        <p className="text-slate-500 text-sm mt-1">
          Stay up to date with new features, course releases, and community events
        </p>
      </div>

      <div className="space-y-6">
        {articles.map((art) => (
          <div
            key={art.id}
            className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm hover:border-sky-300 transition space-y-3"
          >
            <div className="flex items-center gap-3 text-xs">
              <span className="bg-sky-50 text-sky-700 font-bold px-2.5 py-1 rounded-md">
                {art.category}
              </span>
              <span className="flex items-center gap-1 text-slate-400">
                <Calendar className="w-3.5 h-3.5" />
                {art.date}
              </span>
            </div>
            <h2 className="text-xl font-bold text-slate-800">{art.title}</h2>
            <p className="text-slate-600 text-sm leading-relaxed">{art.summary}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsPage;
