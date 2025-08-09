import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { DailyChecklistProvider } from './context/DailyChecklistContext';
import DailyChecklist from './components/DailyChecklist';

export default function App() {
  return (
    // The background color is now controlled by the class on the <html> element via the ThemeContext
    <div className="min-h-screen flex items-center justify-center p-4 font-sans bg-white dark:bg-black">
      <ThemeProvider>
        <DailyChecklistProvider>
          <DailyChecklist />
        </DailyChecklistProvider>
      </ThemeProvider>
    </div>
  );
}