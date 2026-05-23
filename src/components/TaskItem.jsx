import { motion } from "framer-motion";
import { CheckCircle2, Circle, Trash2 } from "lucide-react";
import { updateTask, deleteTask } from "../services/api";
import { useState } from "react";

export default function TaskItem({ task, onTaskUpdate }) {
  const [isDeleting, setIsDeleting] = useState(false);
  const isCompleted = task.status === "completed";

  const handleToggle = async () => {
    try {
      await updateTask(task._id, { 
        status: isCompleted ? "pending" : "completed" 
      });
      onTaskUpdate();
    } catch (error) {
      console.error("Failed to update task:", error);
    }
  };

  const handleDelete = async () => {
    try {
      setIsDeleting(true);
      await deleteTask(task._id);
      onTaskUpdate();
    } catch (error) {
      console.error("Failed to delete task:", error);
      setIsDeleting(false);
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
      whileHover={{ scale: 1.01, y: -2 }}
      className={`glass-card p-6 rounded-[28px] flex items-start gap-5 transition-all duration-300 group ${
        isDeleting ? "opacity-30 scale-95 pointer-events-none" : ""
      } ${isCompleted ? "bg-white/30" : "bg-white/70"}`}
    >
      <motion.button 
        whileTap={{ scale: 0.8 }}
        onClick={handleToggle}
        className={`mt-1.5 p-1 rounded-full transition-all duration-500 ${
          isCompleted 
            ? "text-apple-blue bg-apple-blue/10 scale-110" 
            : "text-apple-gray hover:text-apple-blue hover:bg-apple-blue/5"
        }`}
      >
        {isCompleted ? <CheckCircle2 size={24} strokeWidth={2.5} /> : <Circle size={24} strokeWidth={2} />}
      </motion.button>
      
      <div className="flex-1 min-w-0">
        <h3 className={`text-xl font-bold tracking-tight mb-1.5 transition-all duration-500 truncate ${
          isCompleted ? "text-apple-gray/50 line-through" : "text-apple-text"
        }`}>
          {task.title}
        </h3>
        {task.description && (
          <p className={`text-base leading-relaxed transition-all duration-500 line-clamp-2 ${
            isCompleted ? "text-apple-gray/30" : "text-apple-gray/80"
          }`}>
            {task.description}
          </p>
        )}
      </div>
      
      <div className="flex flex-col items-end gap-3 self-stretch">
        <span className={`text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-full transition-all duration-500 ${
          isCompleted 
            ? "bg-apple-blue/10 text-apple-blue border border-apple-blue/20" 
            : "bg-apple-gray/10 text-apple-gray border border-apple-gray/10"
        }`}>
          {task.status}
        </span>
        
        <div className="flex-1" />

        <motion.button 
          whileHover={{ scale: 1.1, color: "#ef4444" }}
          whileTap={{ scale: 0.9 }}
          onClick={handleDelete}
          className="text-apple-gray/30 hover:bg-red-50 p-2 rounded-xl transition-all opacity-0 group-hover:opacity-100"
        >
          <Trash2 size={20} />
        </motion.button>
      </div>
    </motion.div>
  );
}
