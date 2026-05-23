import TaskItem from "./TaskItem";
import { motion, AnimatePresence } from "framer-motion";

export default function TaskList({ tasks, onTaskUpdate }) {
  return (
    <div className="space-y-4">
      <AnimatePresence mode="popLayout">
        {tasks.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center py-12"
          >
            <p className="text-apple-gray text-lg italic">No tasks found. Time to relax!</p>
          </motion.div>
        ) : (
          tasks.map((task) => (
            <TaskItem key={task._id} task={task} onTaskUpdate={onTaskUpdate} />
          ))
        )}
      </AnimatePresence>
    </div>
  );
}
