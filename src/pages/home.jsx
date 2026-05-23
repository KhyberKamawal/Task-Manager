import { useEffect, useState } from "react";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import { getTasks } from "../services/api";
import { motion, AnimatePresence } from "framer-motion";
import { LayoutDashboard, CheckCircle, Clock, ListTodo } from "lucide-react";

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await getTasks();
      setTasks(res.data.tasks || []);
    } catch (error) {
      console.error("Failed to fetch tasks:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const completedCount = tasks.filter(t => t.status === "completed").length;
  const pendingCount = tasks.length - completedCount;

  return (
    <div className="min-h-screen w-full bg-apple-bg text-apple-text p-4 md:p-8 lg:p-12 flex flex-col items-center overflow-x-hidden relative">
      <div className="noise" />
      
      {/* Dynamic Background */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
            x: [0, 50, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] rounded-full bg-gradient-to-br from-apple-blue/10 to-transparent blur-[120px]"
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.3, 1],
            rotate: [0, -90, 0],
            x: [0, -50, 0],
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute top-[30%] -right-[10%] w-[50%] h-[50%] rounded-full bg-gradient-to-tl from-purple-500/10 to-transparent blur-[120px]"
        />
        <div className="absolute bottom-0 left-[20%] w-[40%] h-[40%] rounded-full bg-cyan-400/5 blur-[100px]" />
      </div>

      {/* Header Section */}
      <motion.header 
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-4xl mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6 relative z-10"
      >
        <div className="text-left">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-apple-blue rounded-xl shadow-lg shadow-apple-blue/30">
              <LayoutDashboard className="text-white" size={24} />
            </div>
            <span className="text-sm font-semibold text-apple-blue uppercase tracking-widest">Workspace</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight">Today</h1>
          <p className="text-apple-gray text-xl mt-2">Manage your flow with precision.</p>
        </div>

        {/* Stats Dashboard */}
        <div className="grid grid-cols-3 gap-4">
          <StatCard icon={<ListTodo size={18} />} label="Total" value={tasks.length} color="text-apple-text" />
          <StatCard icon={<Clock size={18} />} label="Pending" value={pendingCount} color="text-orange-500" />
          <StatCard icon={<CheckCircle size={18} />} label="Done" value={completedCount} color="text-green-500" />
        </div>
      </motion.header>

      <main className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10">
        {/* Left Column: Form */}
        <div className="lg:col-span-5 space-y-6">
          <div className="sticky top-8">
            <h2 className="text-sm font-bold text-apple-gray uppercase tracking-widest mb-4 ml-2">New Task</h2>
            <TaskForm onTaskAdded={fetchTasks} />
          </div>
        </div>

        {/* Right Column: List */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center justify-between mb-4 ml-2">
            <h2 className="text-sm font-bold text-apple-gray uppercase tracking-widest">Active Tasks</h2>
            <div className="text-xs font-medium text-apple-gray bg-white/50 px-3 py-1 rounded-full border border-white/50 shadow-sm">
              {tasks.length} items
            </div>
          </div>
          
          <section className="min-h-[400px]">
            {loading && tasks.length === 0 ? (
              <div className="flex flex-col items-center justify-center p-24 space-y-4 glass-card rounded-3xl">
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-apple-blue"></div>
                <p className="text-apple-gray font-medium">Syncing your tasks...</p>
              </div>
            ) : (
              <TaskList tasks={tasks} onTaskUpdate={fetchTasks} />
            )}
          </section>
        </div>
      </main>
    </div>
  );
}

function StatCard({ icon, label, value, color }) {
  return (
    <motion.div 
      whileHover={{ y: -4 }}
      className="glass-card p-4 rounded-2xl min-w-[100px] text-center flex flex-col items-center gap-1"
    >
      <div className={`${color} mb-1 opacity-80`}>{icon}</div>
      <div className="text-2xl font-bold">{value}</div>
      <div className="text-[10px] font-bold text-apple-gray uppercase tracking-tighter">{label}</div>
    </motion.div>
  );
}
