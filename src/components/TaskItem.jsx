import React, { useContext, useState } from 'react';
import { DailyChecklistContext } from '../context/DailyChecklistContext';
import TaskNoteInput from './TaskNoteInput';

export default function TaskItem({ dayId, task }) {
  const { dispatch } = useContext(DailyChecklistContext);
  const [showNote, setShowNote] = useState(false);

  const handleToggleCompleted = () => {
    dispatch({ type: 'TOGGLE_TASK_COMPLETED', payload: { dayId, taskId: task.id } });
  };

  const handleUpdateNote = (dId, tId, note) => {
    dispatch({ type: 'UPDATE_TASK_NOTE', payload: { dayId: dId, taskId: tId, note } });
  };

  const handleDeleteTask = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      dispatch({ type: 'DELETE_TASK', payload: { dayId, taskId: task.id } });
    }
  };

  const completedStyles = 'dark:bg-blue-900 dark:border-l-4 dark:border-blue-700 bg-blue-100 border-l-4 border-blue-400';
  const incompleteStyles = 'dark:bg-gray-900 dark:border-l-4 dark:border-blue-700 bg-white border-l-4 border-blue-200';
  const textCompletedStyles = 'dark:line-through dark:text-gray-400 line-through text-gray-500';
  const textIncompleteStyles = 'dark:text-gray-200 text-gray-800';

  return (
    <li className={`flex flex-col p-4 rounded-lg shadow-sm mb-3 transition duration-200 ease-in-out hover:shadow-md hover:scale-[1.01] transform origin-center ${task.completed ? completedStyles : incompleteStyles}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center flex-grow">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={handleToggleCompleted}
            className="form-checkbox h-5 w-5 dark:text-blue-400 text-blue-600 rounded focus:ring-blue-300 dark:bg-gray-950 dark:border-gray-700 bg-white border-gray-300 cursor-pointer"
          />
          <span className={`ml-3 text-lg font-medium break-all whitespace-pre-line ${task.completed ? textCompletedStyles : textIncompleteStyles}`} style={{wordBreak: 'break-all'}}>
            {task.text}
          </span>
        </div>
  <div className="flex items-center space-x-2 bg-white/90 dark:bg-white/10 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-2 shadow-sm">
          <button onClick={() => setShowNote(!showNote)} className={`px-3 py-1 text-sm font-medium rounded-md ...`} title="Add/View Note">
            {showNote ? 'Close Note' : 'View Note'}
          </button>
          <button onClick={handleDeleteTask} className="px-3 py-1 bg-red-600 text-white text-sm font-medium rounded-md hover:bg-red-700 transition-colors duration-150" title="Delete Task">
            Delete
          </button>
        </div>
      </div>
      {showNote && (
        <TaskNoteInput dayId={dayId} taskId={task.id} initialNote={task.note} onUpdateNote={handleUpdateNote} />
      )}
    </li>
  );
}