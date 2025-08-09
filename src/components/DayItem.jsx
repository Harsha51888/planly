import React, { useContext, useMemo, useState } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { DailyChecklistContext } from '../context/DailyChecklistContext';
import { getDisplayDate } from '../utils/dateUtils';
import AddTaskForm from './AddTaskForm';
import TaskItem from './TaskItem';

export default function DayItem({ day }) {
  const { dispatch } = useContext(DailyChecklistContext);
  const { themeMode } = useContext(ThemeContext);
  const [taskFilter, setTaskFilter] = useState('all'); // 'all', 'completed', 'incomplete'

  const completedTasks = day.tasks.filter((task) => task.completed).length;
  const totalTasks = day.tasks.length;
  const progressPercentage = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  const handleToggleExpansion = () => {
    dispatch({ type: 'TOGGLE_DAY_EXPANSION', payload: { dayId: day.id } });
  };

  const handleDeleteDay = () => {
    if (window.confirm(`Are you sure you want to delete the day "${getDisplayDate(day.date)}"?`)) {
      dispatch({ type: 'DELETE_DAY', payload: day.id });
    }
  };

  const filteredTasks = useMemo(() => {
    if (taskFilter === 'completed') return day.tasks.filter(task => task.completed);
    if (taskFilter === 'incomplete') return day.tasks.filter(task => !task.completed);
    return day.tasks;
  }, [day.tasks, taskFilter]);

  // ... (JSX for the DayItem component)
  return (
    <div className="mb-4 rounded-lg overflow-hidden shadow-xl dark:bg-gray-900 dark:border-gray-800 bg-white border-gray-200">
      {/* Header */}
  <div
    className="flex flex-col gap-2 p-2 sm:flex-row sm:items-center sm:justify-between sm:gap-0 sm:py-4 sm:px-6 py-3 bg-blue-600 dark:bg-blue-700 text-white rounded-t-lg shadow-md cursor-pointer select-none"
    onClick={handleToggleExpansion}
  >
    <div className="flex flex-col w-full gap-2 sm:flex-row sm:items-center sm:w-auto">
      <div className="flex items-center w-full sm:w-auto min-w-0">
        <svg
          className={`w-6 h-6 mr-2 sm:mr-3 text-white flex-shrink-0 transform transition-transform duration-200 ${day.isExpanded ? 'rotate-90' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
        </svg>
        <span className="text-white text-base sm:text-lg md:text-xl font-bold truncate block min-w-0" style={{maxWidth:'100%'}}>{getDisplayDate(day.date)}</span>
      </div>
    </div>
    <div className="flex flex-col gap-2 w-full sm:w-auto sm:flex-row sm:items-center sm:gap-4 sm:justify-end">
      {/* Progress Bar */}
      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        <span className="text-blue-100 text-xs sm:text-sm font-semibold whitespace-nowrap">{completedTasks} / {totalTasks}</span>
        <div className="w-16 sm:w-20 md:w-24 bg-blue-300 dark:bg-blue-900 rounded-full h-2 flex-shrink-0">
          <div
            className="bg-blue-500 dark:bg-blue-400 h-2 rounded-full transition-all"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      </div>
      <button
        onClick={e => { e.stopPropagation(); handleDeleteDay(); }}
        className="p-2 bg-red-600 text-white rounded-full hover:bg-red-700 text-xs sm:text-sm md:text-base flex-shrink-0"
        title="Delete Day"
      >
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 011-1h4a1 1 0 110 2H8a1 1 0 01-1-1z"
            clipRule="evenodd"
          ></path>
        </svg>
      </button>
    </div>
  </div>

      {/* Body (Collapsible) */}
      {day.isExpanded && (
        <div className="p-2 sm:p-3 md:p-4 pt-0">
          <AddTaskForm dayId={day.id} />
          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-4">
            <button
              className={`px-2 sm:px-3 py-1 rounded-full font-semibold border text-xs sm:text-sm md:text-base transition-colors duration-150 focus:outline-none ${taskFilter === 'all'
                ? (themeMode === 'dark' ? 'bg-blue-700 text-white border-blue-700' : 'bg-blue-500 text-white border-blue-500')
                : (themeMode === 'dark' ? 'bg-gray-800 text-blue-300 border-blue-700' : 'bg-white text-blue-500 border-blue-300')}`}
              onClick={() => setTaskFilter('all')}
            >
              All
            </button>
            <button
              className={`px-2 sm:px-3 py-1 rounded-full font-semibold border text-xs sm:text-sm md:text-base transition-colors duration-150 focus:outline-none ${taskFilter === 'completed'
                ? (themeMode === 'dark' ? 'bg-blue-700 text-white border-blue-700' : 'bg-blue-500 text-white border-blue-500')
                : (themeMode === 'dark' ? 'bg-gray-800 text-blue-300 border-blue-700' : 'bg-white text-blue-500 border-blue-300')}`}
              onClick={() => setTaskFilter('completed')}
            >
              Completed
            </button>
            <button
              className={`px-2 sm:px-3 py-1 rounded-full font-semibold border text-xs sm:text-sm md:text-base transition-colors duration-150 focus:outline-none ${taskFilter === 'incomplete'
                ? (themeMode === 'dark' ? 'bg-blue-700 text-white border-blue-700' : 'bg-blue-500 text-white border-blue-500')
                : (themeMode === 'dark' ? 'bg-gray-800 text-blue-300 border-blue-700' : 'bg-white text-blue-500 border-blue-300')}`}
              onClick={() => setTaskFilter('incomplete')}
            >
              Incomplete
            </button>
          </div>
          <ul className="overflow-x-auto">
            {filteredTasks.length === 0 && (
              <p className="text-center italic text-gray-400">No {taskFilter} tasks.</p>
            )}
            {filteredTasks.map((task) => (
              <TaskItem key={task.id} dayId={day.id} task={task} />
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}