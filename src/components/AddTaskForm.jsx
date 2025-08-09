import React, { useState, useContext } from 'react';
import { DailyChecklistContext } from '../context/DailyChecklistContext';

export default function AddTaskForm({ dayId }) {
  const [newTaskText, setNewTaskText] = useState('');
  const { dispatch } = useContext(DailyChecklistContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newTaskText.trim()) {
      dispatch({ type: 'ADD_TASK', payload: { dayId, taskText: newTaskText } });
      setNewTaskText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4 flex items-center space-x-3 p-2 rounded-lg shadow-inner border dark:bg-gray-900 dark:border-gray-800 bg-gray-100 border-gray-200">
      <input
        type="text"
        value={newTaskText}
        onChange={(e) => setNewTaskText(e.target.value)}
        placeholder="Add a new task to this day..."
        className="flex-grow p-2 rounded-md dark:bg-black dark:text-gray-200 dark:border-gray-700 bg-white text-gray-800 border-gray-300 focus:ring-blue-500 focus:border-blue-500 text-sm placeholder-gray-400"
      />
  <button type="submit" className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-150 ease-in-out shadow-md">
        Add Task
      </button>
    </form>
  );
}