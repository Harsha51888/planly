import React, { useContext, useState, useMemo } from 'react';
import { DailyChecklistContext } from '../context/DailyChecklistContext';
import { formatDateForStorage, getDisplayDate, getNextDay } from '../utils/dateUtils';

export default function AddDayForm() {
  const { state, dispatch } = useContext(DailyChecklistContext);
  const [selectedDate, setSelectedDate] = useState(formatDateForStorage(new Date()));

  const nextAvailableDay = useMemo(() => {
    if (state.days.length === 0) {
      return formatDateForStorage(new Date());
    }
    const latestDate = state.days.reduce((latest, current) => 
        new Date(current.date) > new Date(latest.date) ? current : latest
    ).date;
    return getNextDay(latestDate);
  }, [state.days]);

  const handleAddNextDay = () => {
    dispatch({ type: 'ADD_DAY', payload: { date: nextAvailableDay } });
  };

  const handleAddSelectedDate = (e) => {
    e.preventDefault();
    if (selectedDate) {
      dispatch({ type: 'ADD_DAY', payload: { date: selectedDate } });
    }
  };

  return (
    <div className="mb-8 p-4 rounded-xl shadow-inner border dark:bg-gray-900 dark:border-gray-800 bg-gray-100 border-gray-200 flex flex-col space-y-4">
      <button onClick={handleAddNextDay} className="w-full px-6 py-3 bg-blue-600 dark:bg-blue-500 text-white text-lg font-semibold rounded-md hover:bg-blue-700 dark:hover:bg-blue-400 transition-colors">
        Add Next Day ({getDisplayDate(nextAvailableDay)})
      </button>
      <form onSubmit={handleAddSelectedDate} className="flex items-center space-x-3">
        <input type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} className="flex-grow p-3 rounded-md ..."/>
        <button type="submit" className="px-6 py-3 bg-blue-600 dark:bg-blue-500 text-white text-lg font-semibold rounded-md hover:bg-blue-700 dark:hover:bg-blue-400 transition-colors">
          Add Selected Date
        </button>
      </form>
    </div>
  );
}