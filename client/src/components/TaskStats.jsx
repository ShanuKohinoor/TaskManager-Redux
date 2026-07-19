import { useSelector } from "react-redux";
import { FaTasks, FaCheckCircle, FaClock } from "react-icons/fa";

export default function TaskStats(){

    const tasks = useSelector((state)=>state.task.tasks || []);

    const totalTasks = tasks.length;

    const completedTasks = tasks.filter((task)=>task.status === "completed").length;

    const pendingTasks = tasks.filter((task)=>task.status === "pending").length;


    return(
        <div className="max-w-5xl mx-auto mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">

            {/* Total Tasks */}
            <div className="bg-[#f2effe] border-2 border-[#b09eff] rounded-2xl p-5 flex items-center justify-between shadow-sm hover:shadow-md transition">
                <div>
                    <p className="text-sm text-[#1a1843]/60 font-medium">
                        Total Tasks
                    </p>

                    <h2 className="text-3xl font-bold text-[#1a1843] mt-2">
                        {totalTasks}
                    </h2>
                </div>

                <div className="w-12 h-12 rounded-xl bg-[#d0c4ff] flex items-center justify-center text-[#1a1843] text-xl">
                    <FaTasks />
                </div>
            </div>


            {/* Completed */}
            <div className="bg-[#f2effe] border-2 border-[#b09eff] rounded-2xl p-5 flex items-center justify-between shadow-sm hover:shadow-md transition">
                <div>
                    <p className="text-sm text-[#1a1843]/60 font-medium">
                        Completed
                    </p>

                    <h2 className="text-3xl font-bold text-[#1a1843] mt-2">
                        {completedTasks}
                    </h2>
                </div>

                <div className="w-12 h-12 rounded-xl bg-[#d0c4ff] flex items-center justify-center text-[#1a1843] text-xl">
                    <FaCheckCircle />
                </div>
            </div>


            {/* Pending */}
            <div className="bg-[#f2effe] border-2 border-[#b09eff] rounded-2xl p-5 flex items-center justify-between shadow-sm hover:shadow-md transition">
                <div>
                    <p className="text-sm text-[#1a1843]/60 font-medium">
                        Pending
                    </p>

                    <h2 className="text-3xl font-bold text-[#1a1843] mt-2">
                        {pendingTasks}
                    </h2>
                </div>

                <div className="w-12 h-12 rounded-xl bg-[#d0c4ff] flex items-center justify-center text-[#1a1843] text-xl">
                    <FaClock />
                </div>
            </div>

        </div>
    )
}