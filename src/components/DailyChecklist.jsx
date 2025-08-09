import React, { useContext } from 'react';
import { DailyChecklistContext } from '../context/DailyChecklistContext';
import { ThemeContext } from '../context/ThemeContext';
import AddDayForm from './AddDayForm';
import DayItem from './DayItem';
import { BsFillSunFill, BsFillMoonStarsFill } from "react-icons/bs";

export default function DailyChecklist() {
  const { state, dispatch } = useContext(DailyChecklistContext);
  const { themeMode, toggleTheme } = useContext(ThemeContext);

  const handleClearAllDays = () => {
    if (window.confirm('Are you sure you want to clear ALL days and tasks?')) {
      localStorage.removeItem('dailyChecklistApp');
      // A full reload is one way to reset state from all components
      window.location.reload();
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-2 sm:p-4 md:p-6 rounded-xl shadow-2xl dark:bg-gray-950 bg-white">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4 sm:gap-0">
        <h1 className="text-2xl sm:text-4xl font-extrabold text-center flex-grow dark:text-white text-gray-900">
          PLANLY
        </h1>
        <button
          onClick={toggleTheme}
          className={`p-3 rounded-full border-2 transition-colors duration-150 focus:outline-none
            ${themeMode === 'dark'
              ? 'bg-gray-800 text-yellow-300 border-yellow-400 hover:bg-gray-700'
              : 'bg-yellow-300 text-gray-900 border-yellow-400 hover:bg-yellow-200'}`}
          title={themeMode === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {themeMode === 'dark' ? <BsFillMoonStarsFill className="w-5 h-5" /> : <BsFillSunFill className="w-5 h-5" />}
        </button>
      </div>

      <AddDayForm />

      {state.days.length === 0 ? (
        <p className="text-center dark:text-gray-400 text-gray-600 text-xl italic mt-10">
          Click "Add Next Day" or select a date to start your checklist!
        </p>
      ) : (
        state.days.map((day) => <DayItem key={day.id} day={day} />)
      )}

      {state.days.length > 0 && (
        <div className="mt-8 text-center">
          <button
            onClick={handleClearAllDays}
            className="px-8 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-full shadow-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2"
          >
            Clear All Days
          </button>
        </div>
      )}
    </div>
  );
}