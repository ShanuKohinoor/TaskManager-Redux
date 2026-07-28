import { memo, useState, useEffect, useRef } from "react";
import {
  FaCalendarAlt,
  FaClock,
  FaTag,
  FaCheck,
  FaTrash,
  FaEdit,
  FaEllipsisV
} from "react-icons/fa";

function TaskCard({ task, onToggle, onDelete, onEdit }) {
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const formatDate = (date) => {
    if (!date) return null;

    return new Date(date).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const priorityStyles = {
    high: "bg-red-50 text-red-600 border-red-100",
    medium: "bg-amber-50 text-amber-600 border-amber-100",
    low: "bg-emerald-50 text-emerald-600 border-emerald-100",
  };

  const isCompleted = task.status === "completed";

  return (
    <div
      className={`
      relative
      border
      rounded-2xl
      p-3.5 sm:p-4
      shadow-sm
      hover:shadow-md
      transition-all
      duration-200
      flex
      flex-col
      gap-2.5
      overflow-visible
      ${
        isCompleted
          ? "bg-slate-50/70 border-slate-200"
          : "bg-white border-[#b09eff]/40 hover:border-[#b09eff]"
      }
      `}
    >
      {/* Top Main Section */}
      <div className="flex items-start justify-between gap-3">
        {/* Left: Checkbox + Title/Description */}
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <button
            onClick={() => onToggle(task._id)}
            aria-label={isCompleted ? "Mark as pending" : "Mark as completed"}
            className={`
              mt-0.5
              flex-shrink-0
              w-5 h-5
              rounded-md
              border
              flex items-center justify-center
              transition-all duration-200 cursor-pointer
              ${
                isCompleted
                  ? "bg-blue-600 border-blue-600 text-white shadow-sm"
                  : "border-slate-300 hover:border-blue-500 bg-white"
              }
            `}
          >
            {isCompleted && <FaCheck className="text-[10px]" />}
          </button>

          <div className="flex-1 min-w-0 flex flex-col gap-0.5">
            <h2
              className={`text-lg font-semibold truncate transition-colors ${
                isCompleted ? "line-through text-slate-400" : "text-[#1a1843]"
              }`}
            >
              {task.title}
            </h2>

            {task.description && (
              <p
                className={`text-md line-clamp-1 break-words transition-colors ${
                  isCompleted ? "text-slate-400" : "text-[#1a1843]/70"
                }`}
              >
                {task.description}
              </p>
            )}
          </div>
        </div>

        {/* Right: Priority Badge & Options Menu */}
        <div className="flex items-center gap-1.5 flex-shrink-0">
          {/* Priority */}
          <div
            className={`px-2.5 py-0.5 rounded-full border text-[11px] font-bold capitalize ${
              priorityStyles[task.priority] || priorityStyles.medium
            }`}
          >
            {task.priority || "medium"}
          </div>

          {/* Three Dots Action Menu */}
          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setShowMenu((prev) => !prev)}
              aria-label="Task options"
              className="p-1 rounded-lg text-slate-400 hover:text-[#1a1843] hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <FaEllipsisV className="text-xs" />
            </button>

            {/* Dropdown Menu */}
            {showMenu && (
              <div className="absolute right-0 mt-1 w-32 bg-white border border-slate-200 rounded-xl shadow-lg py-1 z-20 animate-in fade-in zoom-in-95 duration-100">
                <button
                  onClick={() => {
                    setShowMenu(false);
                    onEdit(task);
                  }}
                  className="w-full flex items-center gap-2 px-3 py-1.5 text-xs font-semibold text-[#1a1843] hover:bg-slate-50 transition-colors"
                >
                  <FaEdit className="text-xs text-slate-500" />
                  Edit
                </button>

                <button
                  onClick={() => {
                    setShowMenu(false);
                    onDelete(task._id);
                  }}
                  className="w-full flex items-center gap-2 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 transition-colors"
                >
                  <FaTrash className="text-xs text-red-500" />
                  Delete
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer Info Row: Category & Dates */}
      <div className="flex items-center justify-between gap-2 pt-1 text-[11px] text-slate-500">
        {/* Category Pill/Text */}
        <div className="flex items-center gap-1 text-[#1a1843]/70 font-medium">
          <FaTag className="text-[10px] text-slate-400" />
          <span>{task.category || "General"}</span>
        </div>

        {/* Deadline & Target */}
        <div className="flex items-center gap-3">
          {task.deadline && (
            <p className="flex items-center gap-1">
              <FaCalendarAlt className="text-slate-400 text-[10px]" />
              <span>{formatDate(task.deadline)}</span>
            </p>
          )}

          {task.targetTime && (
            <p className="flex items-center gap-1">
              <FaClock className="text-slate-400 text-[10px]" />
              <span>{task.targetTime}</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default memo(TaskCard);