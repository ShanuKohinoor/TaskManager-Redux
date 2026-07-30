import { useSelector, useDispatch } from "react-redux";
import { fetchTasks, deleteTask, updateStatus, setSearch, setFilter,setSortBy } from "../features/tasks/taskSlice";
import TaskForm from "../components/TaskForm";
import { useState, useEffect } from "react";
import { FaFilter, FaSearch, FaPlus, FaInbox, FaUserCircle, FaRobot, FaSortAmountDown,FaExclamationTriangle } from "react-icons/fa";
import { FiChevronDown } from "react-icons/fi";
import TaskCard from "../components/TaskCard";
import TaskStats from "../components/TaskStats";
import { useNavigate } from "react-router-dom";
import AITaskGenerator from "../components/AITaskGenerator";
import smartTaskLogo from "../assets/smartTask-logo.png"
import { logout } from "../features/auth/authSlice";
import { clearGeneratedTasks } from "../features/ai/aiSlice";


export default function Dashboard() {
  const { user } = useSelector((state) => state.auth);
  const { tasks, search, filter,sortBy, loading, error } = useSelector((state) => state.task);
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

  // Sort Task by Priority
filteredTasks = [...filteredTasks].sort((a,b)=>{

    if(sortBy === "recent"){
        return new Date(b.createdAt) - new Date(a.createdAt);
    }


    if(sortBy === "deadline"){

        if(!a.deadline) return 1;
        if(!b.deadline) return -1;

        return new Date(a.deadline) - new Date(b.deadline);
    }


    if(sortBy === "priority"){

        const priority={
            high:3,
            medium:2,
            low:1
        }

        return priority[b.priority] - priority[a.priority];

    }


    return 0;

});

//For greeting
const getGreeting = () => {
  const hour = new Date().getHours();

  if (hour < 12) {
    return "Good morning";
  }

  if (hour < 18) {
    return "Good afternoon";
  }

  return "Good evening";
};


  // For API (Asynchronous)
  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f8f7fd] flex flex-col items-center justify-center gap-6">
        <div className="w-12 h-12 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
        <p className="text-sm font-semibold text-slate-500 tracking-wider uppercase">Success begins with the next task...</p>
      </div>
    );
  }

if (error) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f7f5ff] via-[#f2effe] to-[#e6e0ff] flex items-center justify-center px-4">
      <div className="w-full max-w-lg bg-white rounded-3xl shadow-xl border border-red-100 p-8 text-center">

         {/* Error Icon */}
        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-red-100 flex items-center justify-center">
          <FaExclamationTriangle className="text-4xl text-red-500" />
        </div>

        {/* Error message */}
        <h2 className="text-2xl font-bold text-slate-800">
          Oops! {error}
        </h2>


        {/* Retry Button */}
        <button
          onClick={() => dispatch(fetchTasks())}
          className="mt-6 px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-2xl font-semibold transition cursor-pointer"
        >
          Try again
        </button>
      </div>
    </div>
  );
}


  return (
            <div 
            className="
            relative
            min-h-screen 
            bg-gradient-to-br 
            from-[#f8f7ff] 
            via-[#f2effe] 
            to-[#e9e3ff]
            p-4 
            sm:p-6 
            md:p-8 
            text-slate-800 
            font-sans
            overflow-x-hidden
            "
            >
        {/* Header */}
              <div
                className="
                relative
                z-50
                max-w-6xl
                mx-auto
                overflow-visible
                bg-gradient-to-br
                from-[#f2effe]
                via-white
                to-[#d0c4ff]
                border
                border-[#d0c4ff]
                rounded-3xl
                shadow-md
                p-4
                sm:p-5
                flex
                flex-col
                sm:flex-row
                justify-between
                items-center
                gap-5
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
            mb-2
            "
            >
              <div
                className="
                  w-12
                  h-12
                  sm:w-14
                  sm:h-14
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
                  font-bold
                  text-slate-900
                  tracking-tight
                "
              >
                SmartTask
              </h1>

            </div>

          {/* Welcome Greeting  */}
        <div className="mt-3">

              <h2
                className="
                text-xl
                sm:text-2xl
                font-bold
                text-slate-900
                tracking-tight
                "
              >
                {getGreeting()}, {user?.name} 
              </h2>
            </div>       
        </div>


    <div className="relative">
      <button
      onClick={()=>setShowProfileMenu(!showProfileMenu)}
        className="
        flex
        items-center
        gap-2
        bg-[#f2effe]
        border
        border-[#d0c4ff]
        hover:bg-[#d0c4ff]
        p-2
        rounded-2xl
        hover:bg-purple-100
        transition-all
        cursor-pointer
        "
      >

      <FaUserCircle
        className="
        text-3xl
        text-purple-600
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
      bg-white
      rounded-2xl
      shadow-xl
      border
      border-purple-100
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
      hover:bg-purple-50
      text-slate-700
      font-semibold
      transition-colors
      cursor-pointer
      "
      >

      Profile

      </button>



      <button

      onClick={()=>{
      dispatch(clearGeneratedTasks());

      dispatch(logout());

      navigate("/auth");

      }}

      className="
      w-full
      text-left
      px-5
      py-3
      text-rose-600
      hover:bg-rose-50
      font-semibold
      transition-colors
      cursor-pointer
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
            max-w-6xl
            mx-auto
            mt-6
            bg-white
            border
            border-purple-100
            rounded-3xl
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
              className="w-full md:w-auto flex items-center justify-center gap-2 bg-[#8f7cf7] hover:bg-[#7c3aed] text-white font-bold text-sm tracking-wide px-6 py-3.5 rounded-2xl shadow-md hover:shadow-lg transition-all duration-200 active:scale-95 cursor-pointer"
            >
              <FaPlus className="text-xs" />
              Add Task
            </button>
          ) : (
            /* BACKDROP MODAL */
            <div className="fixed inset-0 bg-slate-900/30 backdrop-blur-sm flex items-center justify-center z-50 p-4 transition-all duration-300 animate-fade-in">
              {/* FORM CONTAINER */}
              <div className="relative bg-white p-6 sm:p-8 rounded-3xl shadow-2xl w-full max-w-md border border-purple-100">
                {/* CLOSE BUTTON */}
                <button
                  onClick={() => setShowForm(false)}
                  className="absolute top-4 right-4 w-8 h-8 bg-purple-50 hover:bg-purple-100 text-purple-700 rounded-full flex items-center justify-center font-bold transition active:scale-90 cursor-pointer"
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
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-[#b09eff] text-sm pointer-events-none" />

          <input
            value={search}
            placeholder="Search tasks..."
            onChange={(e) => dispatch(setSearch(e.target.value))}
            className="
              w-full
              rounded-2xl
              bg-[#f2effe]
              border
              border-[#d0c4ff]
              pl-11
              pr-4
              py-3
              text-sm
              text-[#1a1843]
              placeholder:text-[#8f7cf7]
              transition-all
              duration-300
              focus:outline-none
              focus:bg-white
              focus:border-[#8f7cf7]
              focus:ring-2
              focus:ring-[#d0c4ff]
            "
          />
        </div>

        {/* Filter Dropdown */}
         <div className="relative w-full md:w-auto">
            <div className="flex items-center justify-between gap-3 bg-[#f2effe]/50 border border-[#d0c4ff] hover:bg-[#f2effe] rounded-2xl px-4 py-3 text-sm text-slate-700 font-semibold cursor-pointer transition-all duration-200">
            <span className="flex items-center gap-2 capitalize">
              <FaFilter className="text-md text-purple-400" />
            </span>
           <FiChevronDown className="text-md text-[#b09eff]" />
          </div>

          <select
            value={filter}
            onChange={(e) => dispatch(setFilter(e.target.value))}
            className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
          >
            <option value="all" className="bg-white text-slate-800">All Tasks</option>
            <option value="pending" className="bg-white text-slate-800">Pending</option>
            <option value="completed" className="bg-white text-slate-800">Completed</option>
          </select>
        </div>
        {/* Sort Dropdown */}

        <div className="relative w-full md:w-auto">

        <div
        className="
        flex
        items-center
        justify-between
        gap-3
        bg-[#f2effe]
        border
        border-[#d0c4ff]
        hover:bg-purple-50
        rounded-2xl
        px-4
        py-3
        text-md
        text-slate-700
        font-semibold
        cursor-pointer
        transition-all
        "
        >

        <span className="flex items-center gap-2">
        <FaSortAmountDown className="text-purple-400"/>
        </span>

        </div>


        <select
        value={sortBy}
        onChange={(e)=>dispatch(setSortBy(e.target.value))}
        className="
        absolute
        inset-0
        opacity-0
        cursor-pointer
        w-full
        h-full
        "
        >

        <option value="recent">
        Recently Added
        </option>

        <option value="deadline">
        Deadline Soon
        </option>

        <option value="priority">
        Priority
        </option>

        </select>

        </div>
      </div>
      

      {/* Task List */}
      <div className="max-w-6xl mx-auto mt-6">
        {filteredTasks.length === 0 ? (
          <div className="bg-white border border-dashed border-purple-200 rounded-3xl p-12 text-center flex flex-col items-center justify-center shadow-sm">
            <div className="w-16 h-16 bg-purple-50 rounded-full flex items-center justify-center mb-4">
              <FaInbox className="text-2xl text-purple-500" />
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-1">No tasks yet</h3>
            <p className="text-sm text-slate-500 mb-4">
              Create one manually or let our AI assist you!
            </p>
            <button
              onClick={() => setShowAI(true)}
              className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white font-bold px-5 py-2.5 rounded-2xl transition-all shadow-md cursor-pointer"
            >
              <FaRobot /> Get AI Task Suggestions
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onToggle={handleToggle}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>


      {/* AI Assistant Button */}

      <div className="fixed right-4 bottom-6 md:right-6 md:top-1/2 md:bottom-auto md:-translate-y-1/2 z-40 flex items-center gap-3">
        {showTip && (
          <div className="relative bg-slate-900 text-white text-xs font-semibold px-4 py-3 rounded-2xl shadow-xl animate-bounce flex items-center gap-2 max-w-[220px] sm:max-w-none">
            <span>Need ideas? Use AI Assistant for task suggestions. Plan your day!</span>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setShowTip(false);
              }}
              className="text-slate-400 hover:text-white font-bold ml-1 text-sm cursor-pointer"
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
          bg-purple-600
          text-white
          flex
          items-center
          justify-center
          text-2xl
          shadow-xl shadow-purple-500/20
          hover:scale-110
          transition-all
          shrink-0
          cursor-pointer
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
        bg-white
        border-l
        border-purple-100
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
        bg-purple-50
        text-purple-600
        hover:bg-purple-100
        font-bold
        cursor-pointer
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