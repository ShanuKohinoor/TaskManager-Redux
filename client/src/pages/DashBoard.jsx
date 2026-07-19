import { useSelector, useDispatch } from "react-redux";
import { logout } from "../features/auth/authSlice";
import { deleteTask, updateStatus, setSearch, setFilter } from "../features/tasks/taskSlice";
import TaskForm from "../components/TaskForm";
import { useState, useEffect } from "react";
import { FaFilter, FaSearch, FaPlus, FaSignOutAlt, FaInbox } from "react-icons/fa";
import { FiChevronDown } from "react-icons/fi";
import TaskCard from "../components/TaskCard";
import TaskStats from "../components/TaskStats";
import { fetchTasks } from "../features/tasks/taskSlice";


export default function DashBoard() {
  const { user } = useSelector((state) => state.auth);
  const { tasks, search, filter, loading, error } = useSelector((state) => state.task);
  const dispatch = useDispatch();
  const [showForm, setShowForm] = useState(false); // To display Add Task form
  const [selectedTask, setSelectedTask] = useState(null);


  const handleEdit=(task)=>{
         setSelectedTask(task)  
         setShowForm(true)  
  }
  const handleDelete = (id) => {
    dispatch(deleteTask(id));
  };

  const handleToggle = (id) => {
    const task = tasks.find((task) => task._id === id);
    dispatch(
      updateStatus({
        id,
        status: task.status === "pending" ? "completed" : "pending",
      })
    );
  };

  let filteredTasks = tasks;

  // Search
  filteredTasks = filteredTasks.filter((task) =>
    task.title.toLowerCase().includes(search.toLowerCase())
  );

  // Filter
  filteredTasks = filteredTasks.filter((task) => {
    if (filter === "all") return true;
    return task.status === filter;
  });

  // For API (Asynchronous)
  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#fcfbfe] flex flex-col items-center justify-center gap-4">
        <div className="w-12 h-12 border-4 border-[#b09eff]/30 border-t-[#b09eff] rounded-full animate-spin"></div>
        <p className="text-sm font-semibold text-[#1a1843]/60 tracking-wider uppercase">Loading your workspace...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#fcfbfe] flex items-center justify-center p-5">
        <div className="bg-red-50 border border-red-150 p-6 rounded-2xl max-w-md text-center shadow-sm">
          <p className="text-red-600 font-semibold mb-2">Something went wrong</p>
          <p className="text-sm text-red-500/95">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fcfbfe] p-4 sm:p-6 md:p-8 text-[#1a1843]">
      
      {/* Header */}
      <div className="max-w-5xl mx-auto bg-gradient-to-r from-[#d9d7ff] to-[#b09eff]/40 border border-[#b09eff]/20 rounded-2xl shadow-sm p-5 sm:p-6 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1a1843] tracking-tight">
            SmartTask
          </h1>
          <p className="text-sm text-[#1a1843]/70 font-medium mt-0.5">
            Welcome back, <span className="font-bold text-[#1a1843]">{user?.name}</span>
          </p>
        </div>

        <button
          onClick={() => dispatch(logout())}
          className="flex items-center gap-2 bg-[#ff9e9e]/20 hover:bg-[#ff9e9e] text-[#9e3f3f] hover:text-[#1a1843] px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 active:scale-95 shadow-sm"
        >
          <FaSignOutAlt className="text-sm" />
          Logout
        </button>
      </div>
      <TaskStats/>

      {/*Add + Search + Filter */}
      <div className="max-w-5xl mx-auto mt-6 bg-white border border-[#b09eff]/15 rounded-2xl shadow-sm p-4 sm:p-5 flex flex-col md:flex-row items-stretch md:items-center gap-4">
        
        {/* Add Task Control Wrapper */}
        <div className="flex-shrink-0">
          {!showForm ? (
            <button
              onClick={() => setShowForm(true)}
              className="w-full md:w-auto flex items-center justify-center gap-2 bg-[#83ca2a] hover:bg-[#72b024] text-white font-bold text-sm tracking-wide px-6 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 active:scale-95"
            >
              <FaPlus className="text-xs" />
              Add Task
            </button>
          ) : (
            /* BACKDROP MODAL */
            <div className="fixed inset-0 bg-[#1a1843]/45 backdrop-blur-sm flex items-center justify-center z-50 p-4 transition-all duration-300 animate-fade-in">
              {/* FORM CONTAINER */}
              <div className="relative bg-white p-6 sm:p-8 rounded-2xl shadow-2xl w-full max-w-md border border-[#b09eff]/20">
                {/* CLOSE BUTTON */}
                <button
                  onClick={() => setShowForm(false)}
                  className="absolute -top-3 -right-3 w-8 h-8 bg-[#ff9e9e] hover:bg-[#ff7d7d] text-[#1a1843] rounded-full flex items-center justify-center font-bold shadow-md transition active:scale-90"
                >
                  x
                </button>
                {/* TASK FORM */}
                <TaskForm closeForm={() =>{
                   setShowForm(false)
                   setSelectedTask(null)
                }} 
                   editTask={selectedTask}/>
              </div>
            </div>
          )}
        </div>

        {/* Search */}
        <div className="relative flex-1">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-[#1a1843]/40 text-sm pointer-events-none" />
          <input
            value={search}
            placeholder="Search tasks..."
            onChange={(e) => dispatch(setSearch(e.target.value))}
            className="peer w-32 md:w-40 focus:w-full transition-all duration-300 ease-in-out rounded-xl border       border-[#b09eff]/30
                   bg-[#f2effe] pl-11 pr-4 py-3 text-sm font-medium text-[#1a1843] placeholder:text-[#1a1843]/50
                   focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#b09eff]/40 focus:border-[#b09eff]"
          />
        </div>

        {/* Filter Dropdown */}
        <div className="relative flex-shrink-0">
          <div className="flex items-center justify-between gap-3 bg-[#fcfbfe] border border-[#b09eff]/20 hover:border-[#b09eff] rounded-xl px-4 py-3.5 text-sm text-[#1a1843] font-bold cursor-pointer transition-all duration-200">
            <span className="flex items-center gap-2 capitalize">
              <FaFilter className="text-md text-[#1a1843]/50" />
            </span>
           <FiChevronDown className="text-sm text-[#1a1843]/45" />
          </div>

          <select
            value={filter}
            onChange={(e) => dispatch(setFilter(e.target.value))}
            className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
          >
            <option value="all">All Tasks</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
        </div>

      </div>

      {/* Task List Workspace */}
      <div className="max-w-5xl mx-auto mt-6 space-y-4">
        {filteredTasks.length === 0 ? (
          <div className="bg-white border border-dashed border-[#b09eff]/30 rounded-2xl p-12 text-center flex flex-col items-center justify-center">
            <div className="w-16 h-16 bg-[#f2effe] rounded-full flex items-center justify-center mb-4">
              <FaInbox className="text-2xl text-[#b09eff]" />
            </div>
            <h3 className="text-lg font-bold text-[#1a1843] mb-1">No tasks to show</h3>
            <p className="text-sm text-[#1a1843]/60 max-w-xs">
              Try modifying your active filter categories or search query to explore your items.
            </p>
          </div>
        ) : (
          filteredTasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              onToggle={handleToggle}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))
        )}
      </div>

    </div>
  );
}