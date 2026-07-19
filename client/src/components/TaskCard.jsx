import { memo } from "react";
import {
  FaCalendarAlt,
  FaClock,
  FaTag,
  FaCheck,
  FaTrash,
  FaEdit
} from "react-icons/fa";


function TaskCard({ task, onToggle, onDelete,onEdit }) {

  const formatDate = (date) => {
    if (!date) return "No deadline";

    return new Date(date).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };


  const priorityDot = {
    high: "bg-red-500",
    medium: "bg-orange-500",
    low: "bg-green-500",
  };


  return (
    <div
      className="
      bg-[#f2effe]
      border-2 border-[#b09eff]
      rounded-2xl
      p-5
      shadow-sm
      hover:shadow-md
      transition-all
      duration-200
      flex
      flex-col
      md:flex-row
      justify-between
      gap-5
      "
    >

      {/* LEFT SIDE */}
      <div className="flex-1">

        {/* Title */}

        <h2
          className={`
          text-xl
          font-bold
          text-[#1a1843]
          ${
            task.status === "completed"
              ? "line-through text-[#1a1843]/40"
              : ""
          }
          `}
        >
          {task.title}
        </h2>



        {/* Description */}

        {task.description && (
          <p className="mt-2 text-sm text-[#1a1843]/60">
            {task.description}
          </p>
        )}




        {/* Priority + Category */}

        <div className="flex flex-wrap gap-2 mt-4">


          {/* Priority */}

          <div
            className="flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#b09eff]/30 text-xs font-bold text-[#1a1843]
            "
          >

            <span
              className={`
              w-2.5
              h-2.5
              rounded-full
              ${priorityDot[task.priority]}
              `}
            ></span>

            {task.priority || "medium"}

          </div>




          {/* Category */}

          <div
            className="
            flex
            items-center
            gap-1
            px-3
            py-1
            rounded-full
            bg-[#d0c4ff]
            text-[#1a1843]
            text-xs
            font-bold
            "
          >

            <FaTag />

            {task.category || "General"}

          </div>


        </div>




        {/* Date Details */}

        <div
          className="
          mt-4
          flex
          flex-col
          gap-2
          text-sm
          text-[#1a1843]/70
          "
        >

          <p className="flex items-center gap-2">

            <FaCalendarAlt className="text-[#b09eff]" />

            Deadline:

            <span className="font-semibold text-[#1a1843]">
              {formatDate(task.deadline)}
            </span>

          </p>




          {task.targetTime && (

            <p className="flex items-center gap-2">

              <FaClock className="text-[#b09eff]" />

              Target:

              <span className="font-semibold text-[#1a1843]">
                {task.targetTime}
              </span>

            </p>

          )}


        </div>


      </div>





      {/* RIGHT SIDE */}

      <div
        className="
        flex
        md:flex-col
        justify-between
        md:justify-center
        items-center
        md:items-end
        gap-3
        "
      >



        {/* Status */}

        <div
          className="
          flex
          items-center
          gap-2
          px-3
          py-1
          rounded-full
          bg-white
          border
          border-[#b09eff]/30
          text-xs
          font-bold
          text-[#1a1843]
          "
        >

          <span
            className={`
            w-2.5
            h-2.5
            rounded-full
            ${
              task.status === "pending"
              ? "bg-blue-500"
              : "bg-green-500"
            }
            `}
          ></span>

          {task.status}

        </div>




        {/* Buttons */}

        <div className="flex gap-3">


          <button
            onClick={() => onToggle(task._id)}
            className="flex items-center
            gap-2
            bg-[#83ca2a]
            hover:bg-[#72b024]
            text-white
            px-4
            py-2
            rounded-lg
            text-sm
            font-bold
            transition
            "
          >

            <FaCheck />

            {task.status === "pending"
              ? "Complete"
              : "Undo"}

          </button>

         <button onClick={()=>onEdit(task)} className="flex items-center gap-2 bg-[#d0c4ff] hover:bg-[#b09eff] text-[#1a1843] px-4 py-2 rounded-lg text-sm font-bold transition">
          <FaEdit/>Edit</button>


          <button
            onClick={() => onDelete(task._id)}
            className="
            flex
            items-center
            gap-2
            bg-[#ff9e9e]
            hover:bg-[#ff7d7d]
            text-[#1a1843]
            px-4
            py-2
            rounded-lg
            text-sm
            font-bold
            transition
            "
          >

            <FaTrash />

            Delete

          </button>


        </div>


      </div>


    </div>
  );
}


export default memo(TaskCard);