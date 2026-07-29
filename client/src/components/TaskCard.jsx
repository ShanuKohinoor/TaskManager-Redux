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

  // Close menu when clicking from outside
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

  const isCompleted = task.status === "completed";

  const isOverdue = () => {
  if (!task.deadline || isCompleted) return false;

  const today = new Date();
  const deadlineDate = new Date(task.deadline);

  // remove time comparison
  today.setHours(0,0,0,0);
  deadlineDate.setHours(0,0,0,0);

  return deadlineDate < today;
};

const priorityStyles = {
  high: "bg-red-100 text-red-700 border-red-200",
  medium: "bg-amber-100 text-amber-700 border-amber-200",
  low: "bg-emerald-100 text-emerald-700 border-emerald-200",
};


  const overdue = isOverdue();             // To check overdue


  return (
    <div
      className={`
      relative
      bg-[#FFFFFF]
      border
      border-purple-400
      rounded-3xl
      p-5
      shadow-lg
      hover:shadow-xl
      hover:-translate-y-1
      transition-all
      duration-300
      flex
      flex-col
      gap-4
      min-h-[180px]
      overflow-visible
      ${
      isCompleted
      ? "bg-slate-100 border-slate-300"
      : "hover:border-purple-300"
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
              className={`text-lg font-bold truncate transition-colors ${
              isCompleted
              ? "line-through text-slate-500"
              : "text-slate-900"
              }`}
            >
              {task.title}
            </h2>

            {task.description && (
              <p
                className={`text-sm leading-relaxed transition-colors ${
                isCompleted
                ? "text-slate-500"
                : "text-slate-600"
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

      {/* Footer: Category & Dates */}
    <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-100 text-xs text-slate-600">        {/* Category  */}
        <div className="flex items-center gap-1 text-[#1a1843]/70 font-medium">
          <FaTag className="text-[10px] text-slate-400" />
          <span>{task.category || "General"}</span>
        </div>

        {/* Deadline & Target */}
          {task.deadline && (
            <p
              className={`flex items-center gap-1 font-semibold ${
                overdue
                  ? "text-red-600"
                  : "text-slate-600"
              }`}
            >
              <FaCalendarAlt
                className={`text-[10px] ${
                  overdue
                    ? "text-red-500"
                    : "text-slate-400"
                }`}
              />

              <span>
                {overdue
                  ? "Overdue"
                  : formatDate(task.deadline)}
              </span>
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
  );
}

export default memo(TaskCard);