import { useSelector, useDispatch } from "react-redux";
import { logout } from "../features/auth/authSlice";
import { fetchTasks, deleteTask, updateStatus, setSearch, setFilter } from "../features/tasks/taskSlice";
import TaskForm from "../components/TaskForm";
import { useState, useEffect } from "react";
import { FaFilter, FaSearch, FaPlus, FaInbox, FaUserCircle, FaRobot } from "react-icons/fa";
import { FiChevronDown } from "react-icons/fi";
import TaskCard from "../components/TaskCard";
import TaskStats from "../components/TaskStats";
import { useNavigate } from "react-router-dom";
import AITaskGenerator from "../components/AITaskGenerator";
import smartTaskLogo from "../assets/smartTask-logo.png"


export default function DashBoard() {
  const { user } = useSelector((state) => state.auth);
  const { tasks, search, filter, loading, error } = useSelector((state) => state.task);
  const dispatch = useDispatch();
  const [showForm, setShowForm] = useState(false); // To display Add Task form
  const [selectedTask, setSelectedTask] = useState(null);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showAI,setShowAI] = useState(false)
  const [showTip, setShowTip] = useState(true);

  const navigate = useNavigate()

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
      <div className="min-h-screen bg-[#f7f5ff] flex flex-col items-center justify-center gap-4">
        <div className="w-12 h-12 border-4 border-[#b09eff]/30 border-t-[#b09eff] rounded-full animate-spin"></div>
        <p className="text-sm font-semibold text-[#1a1843]/60 tracking-wider uppercase">Success begins with the next task...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#f7f5ff] flex items-center justify-center p-5">
        <div className="bg-red-50 border border-red-200 p-6 rounded-2xl max-w-md text-center shadow-sm">
          <p className="text-red-600 font-semibold mb-2">Something went wrong</p>
          <p className="text-sm text-red-500/95">{error}</p>
        </div>
      </div>
    );
  }

  return (
   <div 
      className="
      min-h-screen 
      bg-gradient-to-br from-[#f7f5ff] via-[#f2effe] to-[#e6e0ff] 
      p-4 
      sm:p-6 
      md:p-8 
      text-[#1a1843] 
      font-sans"
   >      
      {/* Header */}
          <div
            className="
            relative
            z-50
            max-w-5xl
            mx-auto
            bg-[#f2effe]
            border-2
            border-[#b09eff]
            rounded-2xl
            shadow-sm
            p-5
            sm:p-6
            flex
            flex-col
            sm:flex-row
            justify-between
            items-center
            sm:items-center
            gap-4
            "
          >

          <div>
            {/* Logo Header */}
            <div
            className="
            flex
            flex-col
            sm:flex-row
            items-center
            gap-2
            sm:gap-3
            mb-4
            "
            >
              <div
                className="
                  w-14
                  h-14
                  sm:w-16
                  sm:h-16
                  flex
                  items-center
                  justify-center
                  rounded-2xl
                  overflow-hidden
                "
              >
                <img
                  src={smartTaskLogo}
                  alt="SmartTask Logo"
                  className="
                    w-full
                    h-full
                    object-cover
                  "
                />
              </div>

              <h1
                className="
                  text-xl
                  sm:text-2xl
                  font-black
                  text-[#16123f]
                  tracking-tight
                "
              >
                SmartTask
              </h1>

            </div>
          <p className="text-sm text-[#1a1843]/70 font-medium mt-0.5">
            Welcome back, <span className="font-bold text-[#1a1843]">{user?.name}</span>
          </p>
        </div>
      <div className="relative">


      <button
      onClick={()=>setShowProfileMenu(!showProfileMenu)}
        className="
        flex
        items-center
        gap-2
        bg-[#d0c4ff]
        border-2
        border-[#b09eff]
        px-4
        py-2
        rounded-xl
        hover:bg-[#c4b5ff]
        transition-all
        "
      >

      <FaUserCircle
        className="
        text-3xl
        text-[#1a1843]
        "
      />
      </button>

      {
      showProfileMenu && (

      <div
      className="
      absolute
      right-0
      mt-3
      w-48
      bg-[#f2effe]
      rounded-xl
      shadow-xl
      border-2
      border-[#b09eff]
      overflow-hidden
      z-[999]     
      "
      >


      <button

      onClick={()=>{
      navigate("/profile");
      setShowProfileMenu(false);
      }}

      className="
      w-full
      text-left
      px-5
      py-3
      hover:bg-[#d0c4ff]
      text-[#1a1843]
      font-bold
      transition-colors
      "
      >

      Profile

      </button>



      <button

      onClick={()=>{

      dispatch(logout());

      navigate("/auth");

      }}

      className="
      w-full
      text-left
      px-5
      py-3
      text-red-600
      hover:bg-red-100
      font-bold
      transition-colors
      "
     >
        Logout
       </button>

      </div>

      )

      }
      </div>

      </div>

      <TaskStats/>

      {/*Add + Search + Filter */}
            <div
            className="
            max-w-5xl
            mx-auto
            mt-6
            bg-[#f2effe]
            border-2
            border-[#b09eff]
            rounded-2xl
            shadow-sm
            p-4
            sm:p-5
            flex
            flex-col
            md:flex-row
            items-stretch
            md:items-center
            gap-4
            "
            >        
        {/* Add Task*/}
         <div className="w-full md:w-auto">
            {!showForm ? (
            <button
              onClick={() => setShowForm(true)}
              className="w-full md:w-auto flex items-center justify-center gap-2 bg-[#83ca2a] hover:bg-[#72b024] text-white font-bold text-sm tracking-wide px-6 py-3.5 rounded-xl border border-[#6ba422] shadow-sm hover:shadow-md transition-all duration-200 active:scale-95"
            >
              <FaPlus className="text-xs" />
              Add Task
            </button>
          ) : (
            /* BACKDROP MODAL */
            <div className="fixed inset-0 bg-[#1a1843]/40 backdrop-blur-sm flex items-center justify-center z-50 p-4 transition-all duration-300 animate-fade-in">
              {/* FORM CONTAINER */}
              <div className="relative bg-[#f2effe] p-6 sm:p-8 rounded-2xl shadow-2xl w-full max-w-md border-2 border-[#b09eff]">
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
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-[#1a1843]/50 text-sm pointer-events-none z-10" />
          <input
            value={search}
            placeholder="Search tasks..."
            onChange={(e) => dispatch(setSearch(e.target.value))}
            className="peer w-full md:flex-1 transition-all duration-300 ease-in-out rounded-xl border-2 border-[#b09eff]
                   bg-[#d0c4ff] text-[#1a1843] placeholder-[#1a1843]/60 pl-11 pr-4 py-3 text-sm font-medium
                   focus:bg-[#c4b5ff] focus:outline-none focus:ring-0"
          />
        </div>

        {/* Filter Dropdown */}
         <div className="relative w-full md:w-auto">
            <div className="flex items-center justify-between gap-3 bg-[#d0c4ff] border-2 border-[#b09eff] hover:bg-[#c4b5ff] rounded-xl px-4 py-3 text-sm text-[#1a1843] font-bold cursor-pointer transition-all duration-200">
            <span className="flex items-center gap-2 capitalize">
              <FaFilter className="text-md text-[#1a1843]/60" />
            </span>
           <FiChevronDown className="text-sm text-[#1a1843]/60" />
          </div>

          <select
            value={filter}
            onChange={(e) => dispatch(setFilter(e.target.value))}
            className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
          >
            <option value="all" className="bg-[#f2effe] text-[#1a1843]">All Tasks</option>
            <option value="pending" className="bg-[#f2effe] text-[#1a1843]">Pending</option>
            <option value="completed" className="bg-[#f2effe] text-[#1a1843]">Completed</option>
          </select>
        </div>

      </div>

      {/* Task List */}
      <div className="max-w-5xl mx-auto mt-6 space-y-4">
        {filteredTasks.length === 0 ? (
          <div className="bg-[#f2effe] border-2 border-dashed border-[#b09eff] rounded-2xl p-12 text-center flex flex-col items-center justify-center">
            <div className="w-16 h-16 bg-[#d0c4ff] rounded-full flex items-center justify-center mb-4">
              <FaInbox className="text-2xl text-[#1a1843]" />
            </div>
            <h3 className="text-lg font-bold text-[#1a1843] mb-1">No tasks yet</h3>
            <p className="text-sm text-[#1a1843]/70 mb-4">
              Create one manually or let our AI assist you!
            </p>
            <button
              onClick={() => setShowAI(true)}
              className="flex items-center gap-2 bg-[#b09eff] hover:bg-[#a08eff] text-[#1a1843] font-bold px-4 py-2 rounded-xl transition-all shadow-sm"
            >
              <FaRobot /> Generate Tasks with AI
            </button>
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


      {/* AI Assistant Button */}

      <div className="fixed right-4 bottom-6 md:right-6 md:top-1/2 md:bottom-auto md:-translate-y-1/2 z-40 flex items-center gap-3">
        {showTip && (
          <div className="relative bg-[#1a1843] text-white text-xs font-semibold px-3.5 py-2.5 rounded-xl shadow-lg animate-bounce flex items-center gap-2 max-w-[220px] sm:max-w-none">
            <span>Try AI Assistant to quickly generate tasks or plan your day!</span>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setShowTip(false);
              }}
              className="text-gray-400 hover:text-white font-bold ml-1 text-sm"
            >
              ✕
            </button>
          </div>
        )}

        <button
          onClick={() => {
            setShowAI(true);
            setShowTip(false);
          }}
          className="
          w-14
          h-14
          rounded-2xl
          bg-[#b09eff]
          text-[#1a1843]
          flex
          items-center
          justify-center
          text-2xl
          shadow-xl
          hover:scale-110
          transition-all
          shrink-0
          "
        >
          <FaRobot/>
        </button>
      </div>

              {
        showAI && (

        <div
        className="
        fixed
        right-0
        top-0
        h-screen
        w-full
        sm:w-[420px]
        bg-[#f7f5ff]
        border-l-2
        border-[#b09eff]
        shadow-2xl
        z-50
        p-5
        overflow-y-auto
        "
        >


        <button

        onClick={()=>setShowAI(false)}

        className="
        absolute
        top-4
        right-4
        w-8
        h-8
        rounded-full
        bg-red-400
        text-white
        font-bold
        "
        >
        x
        </button>

        <div className="mt-8">

        <AITaskGenerator/>

        </div>
     </div>

        )
        }
  </div>
  );
}