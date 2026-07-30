import { useSelector } from "react-redux";
import { FaTasks, FaCheckCircle, FaClock } from "react-icons/fa";

export default function TaskStats(){

    const tasks = useSelector((state)=>state.task.tasks || []);

    const totalTasks = tasks.length;

    const completedTasks = tasks.filter((task)=>task.status === "completed").length;

    const pendingTasks = tasks.filter((task)=>task.status === "pending").length;


    return(
        <div className="max-w-6xl mx-auto mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">

            {/* Total Tasks */}
            <div className="bg-[#faf5ff] border border-[#a78bfa] rounded-2xl p-5 flex items-center justify-between shadow-sm hover:shadow-md transition">
                <div>
                    <p className="text-sm text-[#312e81]/70 font-medium">
                        Total Tasks
                    </p>

                    <h2 className="text-3xl font-bold text-[#312e81] mt-2">
                        {totalTasks}
                    </h2>
                </div>

                <div className="w-12 h-12 rounded-xl bg-[#ede9fe] flex items-center justify-center text-[#6d28d9] text-xl">
                    <FaTasks />
                </div>
            </div>


            {/* Completed */}
            <div className="bg-[#faf5ff] border border-[#a78bfa] rounded-2xl p-5 flex items-center justify-between shadow-sm hover:shadow-md transition">
                <div>
                    <p className="text-sm text-[#312e81]/70 font-medium">
                        Completed
                    </p>

                    <h2 className="text-3xl font-bold text-[#312e81] mt-2">
                        {completedTasks}
                    </h2>
                </div>

                <div className="w-12 h-12 rounded-xl bg-[#ede9fe] flex items-center justify-center text-[#6d28d9] text-xl">
                    <FaCheckCircle />
                </div>
            </div>


            {/* Pending */}
            <div className="bg-[#faf5ff] border border-[#a78bfa] rounded-2xl p-5 flex items-center justify-between shadow-sm hover:shadow-md transition">
                <div>
                    <p className="text-sm text-[#312e81]/70 font-medium">
                        Pending
                    </p>

                    <h2 className="text-3xl font-bold text-[#312e81] mt-2">
                        {pendingTasks}
                    </h2>
                </div>

                <div className="w-12 h-12 rounded-xl bg-[#ede9fe] flex items-center justify-center text-[#6d28d9] text-xl">
                    <FaClock />
                </div>
            </div>

        </div>
    )
}