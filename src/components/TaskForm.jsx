import { useState } from "react";
import { createTask } from "../services/api";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";

export default function TaskForm({ onTaskAdded }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      setIsSubmitting(true);
      await createTask({ title, description });
      setTitle("");
      setDescription("");
      onTaskAdded();
    } catch (error) {
      console.error("Failed to create task:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-card p-6 rounded-[32px] overflow-hidden border-white/40 shadow-2xl"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-4">
          <div className="group relative">
            <input
              placeholder="Task title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-transparent text-2xl font-bold placeholder:text-apple-gray/30 focus:outline-none transition-all"
            />
            <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-apple-blue group-focus-within:w-full transition-all duration-300" />
          </div>
          
          <textarea
            placeholder="Add some details..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full bg-transparent text-apple-gray/80 placeholder:text-apple-gray/20 focus:outline-none resize-none min-h-[100px] text-lg leading-relaxed"
          />
        </div>
        
        <div className="flex justify-end pt-2">
          <motion.button
            whileHover={{ scale: 1.02, backgroundColor: "#0077ed" }}
            whileTap={{ scale: 0.98 }}
            disabled={isSubmitting || !title.trim()}
            type="submit"
            className="bg-apple-blue text-white px-8 py-3 rounded-2xl font-semibold flex items-center gap-2 disabled:opacity-30 disabled:grayscale transition-all shadow-xl shadow-apple-blue/25"
          >
            {isSubmitting ? (
              <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <Plus size={20} strokeWidth={2.5} />
                <span>Create Task</span>
              </>
            )}
          </motion.button>
        </div>
      </form>
    </motion.div>
  );
}
