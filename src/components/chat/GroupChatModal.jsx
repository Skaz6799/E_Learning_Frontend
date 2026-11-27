import React, { useState, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { chatApi } from "../../api/chatApi";
import { courseApi } from "../../api/courseApi";
import { useAuth } from "../../context/AuthContext";
import {
  X,
  Send,
  MessageSquare,
  Users,
  RefreshCw,
  Layers,
  BookOpen,
} from "lucide-react";

export const GroupChatModal = ({
  isOpen,
  onClose,
  courseId: propCourseId = null,
  courseTitle: propCourseTitle = null,
}) => {
  const { user } = useAuth();
  const location = useLocation();

  // Detect course context from current page route if not explicitly passed as prop
  const detectCourseFromRoute = () => {
    if (propCourseId) return propCourseId;

    try {
      // 1. Check URL query params: ?courseId=...
      const searchParams = new URLSearchParams(location.search);
      const queryCourseId = searchParams.get("courseId");
      if (queryCourseId) return queryCourseId;

      // 2. Check path pattern: /courses/:id or /learning/:id
      const pathMatch = location.pathname.match(
        /\/(?:courses|learning)\/([a-f0-9]{24})/i
      );
      if (pathMatch && pathMatch[1]) return pathMatch[1];
    } catch (e) {
      // Fallback
    }
    return "all";
  };

  const [currentChannel, setCurrentChannel] = useState("all");
  const [courses, setCourses] = useState([]);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef(null);

  // Sync channel when modal opens or route/props change
  useEffect(() => {
    if (isOpen) {
      const initial = propCourseId || detectCourseFromRoute();
      setCurrentChannel(initial || "all");
    }
  }, [isOpen, propCourseId, location.pathname, location.search]);

  // Load available courses for the channel selector dropdown
  useEffect(() => {
    if (isOpen) {
      courseApi
        .getAllCourses()
        .then((res) => {
          if (res.success && res.courses) {
            setCourses(res.courses);
          }
        })
        .catch(() => {});
    }
  }, [isOpen]);

  // Fetch messages for the currently selected channel
  const fetchMessages = async () => {
    try {
      setLoading(true);
      const targetParam = currentChannel === "all" ? null : currentChannel;
      const data = await chatApi.getMessages(targetParam);
      if (data.success) {
        setMessages(data.messages || []);
      }
    } catch (err) {
      console.error("Failed to load chat messages", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchMessages();
      // Poll every 5 seconds while chat modal is open
      const interval = setInterval(fetchMessages, 5000);
      return () => clearInterval(interval);
    }
  }, [isOpen, currentChannel]);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || sending) return;

    try {
      setSending(true);

      // Determine target courseId for new message
      let targetCourseId = null;
      if (currentChannel !== "all" && currentChannel !== "general") {
        targetCourseId = currentChannel;
      } else if (propCourseId) {
        targetCourseId = propCourseId;
      }

      const data = await chatApi.sendMessage({
        courseId: targetCourseId,
        message: newMessage.trim(),
      });

      if (data.success && data.chatMessage) {
        setMessages((prev) => [...prev, data.chatMessage]);
        setNewMessage("");
      }
    } catch (err) {
      console.error("Failed to send message", err);
    } finally {
      setSending(false);
    }
  };

  if (!isOpen) return null;

  // Determine label for current channel
  const selectedCourseObj = courses.find((c) => c._id === currentChannel);
  const activeChannelTitle =
    propCourseTitle ||
    (selectedCourseObj
      ? selectedCourseObj.title
      : currentChannel === "general"
      ? "General Platform Lounge"
      : "All Discussions");

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl flex flex-col h-[620px] max-h-[92vh] overflow-hidden border border-slate-200">
        {/* Chat Header */}
        <div className="bg-gradient-to-r from-sky-900 to-sky-700 text-white p-4 shadow-md">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <h3 className="font-bold text-base flex items-center gap-2">
                  {currentChannel === "all"
                    ? "Community Group Discussions"
                    : `Course Chat: ${activeChannelTitle}`}
                </h3>
                <p className="text-xs text-sky-200 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  Active collaborative discussion for faculty, admin & learners
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={fetchMessages}
                title="Refresh messages"
                className="p-2 hover:bg-white/10 rounded-lg transition text-sky-200 hover:text-white"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
              </button>
              <button
                onClick={onClose}
                title="Close"
                className="p-2 hover:bg-white/10 rounded-lg transition text-sky-200 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Channel Filter Selector */}
          <div className="mt-3 pt-3 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-1.5 font-medium text-sky-100">
              <Layers className="w-3.5 h-3.5 text-amber-300" />
              <span>Channel / Course Filter:</span>
            </div>
            <select
              value={currentChannel}
              onChange={(e) => setCurrentChannel(e.target.value)}
              className="bg-sky-950/80 text-white border border-sky-600/60 rounded-lg px-2.5 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-amber-400 max-w-full sm:max-w-xs cursor-pointer font-medium"
            >
              <option value="all">🌐 All Discussions (Unified Feed)</option>
              <option value="general">💬 General Platform Lounge</option>
              {courses.map((c) => (
                <option key={c._id} value={c._id}>
                  📚 {c.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Message Thread */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-400">
              <Users className="w-12 h-12 text-slate-300 mb-2" />
              <p className="font-medium text-slate-600">
                No messages in this discussion yet.
              </p>
              <p className="text-xs text-slate-400 mt-1 max-w-sm">
                Say hello, ask a question, or share an insight with your instructors and peers!
              </p>
            </div>
          ) : (
            messages.map((msg) => {
              const isMe =
                msg.sender?._id === user?.id ||
                msg.sender === user?.id ||
                msg.sender?._id === user?._id ||
                msg.sender === user?._id;

              const role = msg.senderRole || msg.sender?.role;
              const isAdminMsg = role === "admin";
              const isInstructorMsg = role === "instructor" || role === "faculty";
              const isStudentMsg = role === "student";

              const courseName = msg.course?.title;

              return (
                <div
                  key={msg._id}
                  className={`flex flex-col ${isMe ? "items-end" : "items-start"}`}
                >
                  <div className="flex flex-wrap items-center gap-1.5 mb-1 px-1 text-[11px] text-slate-500">
                    <span className="font-semibold text-slate-800">
                      {isMe ? "You" : msg.senderName || msg.sender?.name || "Participant"}
                    </span>

                    {/* Role badge */}
                    {isAdminMsg && (
                      <span className="text-[9px] uppercase px-1.5 py-0.5 rounded font-bold bg-purple-100 text-purple-700">
                        Admin
                      </span>
                    )}
                    {isInstructorMsg && (
                      <span className="text-[9px] uppercase px-1.5 py-0.5 rounded font-bold bg-amber-100 text-amber-800">
                        Faculty
                      </span>
                    )}
                    {isStudentMsg && !isMe && (
                      <span className="text-[9px] uppercase px-1.5 py-0.5 rounded font-bold bg-sky-100 text-sky-700">
                        Student
                      </span>
                    )}

                    {/* Course channel tag (shown especially in unified feed) */}
                    {courseName && (
                      <span className="text-[10px] bg-slate-200/80 text-slate-700 px-1.5 py-0.5 rounded flex items-center gap-1">
                        <BookOpen className="w-2.5 h-2.5 text-sky-600" />
                        {courseName}
                      </span>
                    )}

                    <span>•</span>
                    <span>
                      {new Date(msg.createdAt).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>

                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm shadow-sm ${
                      isMe
                        ? "bg-sky-600 text-white rounded-br-xs"
                        : "bg-white text-slate-800 border border-slate-200 rounded-bl-xs"
                    }`}
                  >
                    <p className="whitespace-pre-wrap break-words">{msg.message}</p>
                  </div>
                </div>
              );
            })
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Message Input Form */}
        <form
          onSubmit={handleSendMessage}
          className="p-3 bg-white border-t border-slate-200 flex items-center gap-2"
        >
          <input
            type="text"
            placeholder={
              user
                ? currentChannel === "all"
                  ? "Post to general discussion (or select a specific course above)..."
                  : `Message ${activeChannelTitle}...`
                : "Please login to participate in chat"
            }
            value={newMessage}
            disabled={!user || sending}
            onChange={(e) => setNewMessage(e.target.value)}
            className="flex-1 bg-slate-100 border border-slate-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white transition"
          />
          <button
            type="submit"
            disabled={!newMessage.trim() || sending || !user}
            className="bg-sky-600 hover:bg-sky-700 disabled:opacity-50 text-white px-5 py-2.5 rounded-xl font-medium flex items-center gap-1.5 transition shadow-sm"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">Send</span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default GroupChatModal;
