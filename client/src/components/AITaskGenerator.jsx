import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { generateAITasks } from "../features/ai/aiSlice";
import { FaRobot } from "react-icons/fa";
import { createTask } from "../features/tasks/taskSlice";


export default function AITaskGenerator() {
  const { generatedTasks, loading, error } = useSelector((state) => state.ai);

  const [prompt, setPrompt] = useState("");
  const dispatch = useDispatch();

  // To generate new task with AI
  const handleGenerate = () => {
    if (!prompt.trim()) return;
    dispatch(generateAITasks(prompt));
  };

  // To add AI generated task to task list
  const handleAddTask = (task) => {
    dispatch(
      createTask({
        title: task.title,
        description: task.description,
        priority: task.priority || "medium",
        deadline: task.deadline,
        targetTime: task.targetTime,
        category: task.category,
      })
    );
  };

  return (
    <div className="max-w-full mx-auto mt-8 bg-[#f2effe] border-2 border-[#b09eff] rounded-2xl shadow-sm p-4 sm:p-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-xl bg-[#b09eff] flex items-center justify-center text-[#1a1843]">
          <FaRobot />
        </div>
        <div>
          <h2 className="text-xl font-extrabold text-[#1a1843]">
            AI Task Assistant
          </h2>
          <p className="text-sm text-[#1a1843]/60">
            Describe your goal and generate tasks
          </p>
        </div>
      </div>

      {/* Input Area */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-start gap-2.5">
        <textarea
          value={prompt}
          placeholder="Eg:- Learn React in 30 days"
          onChange={(e) => setPrompt(e.target.value)}
          className="
            w-full
            flex-1
            bg-white
            border-2
            border-[#b09eff]
            rounded-xl
            px-3.5
            py-2.5
            text-sm
            font-medium
            text-[#1a1843]
            placeholder:text-[#1a1843]/60
            outline-none
            focus:bg-[#f2effe]
            transition-all
            duration-300
            resize-none
            h-[46px]
            focus:h-[100px]
          "
        />

        {/* Generate Button */}
        <button
          onClick={handleGenerate}
          disabled={loading}
          className="
            self-end
            sm:self-start
            w-auto
            h-[46px]
            px-4
            py-2
            bg-[#83ca2a]
            hover:bg-[#72b024]
            disabled:opacity-60
            text-white
            text-xs
            font-bold
            tracking-wide
            rounded-xl
            shadow-sm
            transition-all
            duration-200
            active:scale-95
            whitespace-nowrap
            flex-shrink-0
          "
        >
          {loading ? "Generating..." : "Generate"}
        </button>
      </div>

      {error && (
        <p className="mt-3 text-sm text-red-600 font-medium">{error}</p>
      )}

          {/* Generated Tasks */}
          <div className="mt-6 grid gap-4">
            {[...generatedTasks]
              .sort((a, b) => new Date(a.deadline) - new Date(b.deadline))   // To get dates in correct order
              .map((task, index) => (
                <div
            key={index}
             className="bg-white border border-[#d0c4ff] rounded-xl p-4 hover:shadow-md transition overflow-hidden"          >
            <h3 className="text-lg font-bold text-[#1a1843]">
              {task.title}
            </h3>

            <p className="mt-2 text-sm text-[#1a1843]/70">
              {task.description}
            </p>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
              <p>
                <span className="font-bold">Priority:</span> {task.priority}
              </p>
              <p>
                <span className="font-bold">Category:</span> {task.category}
              </p>
              <p>
                <span className="font-bold">Target:</span> {task.targetTime}
              </p>
              <p>
                <span className="font-bold">Deadline:</span> {task.deadline}
              </p>
            </div>

            <button
              onClick={() => handleAddTask(task)}
              className="mt-5 w-full block bg-[#83ca2a] hover:bg-[#72b024] text-white font-bold py-3 rounded-xl transition active:scale-95"
            >
              Add to My Tasks
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}