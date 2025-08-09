import React, { useState, useEffect } from 'react';

export default function TaskNoteInput({ dayId, taskId, initialNote, onUpdateNote }) {
  const [noteText, setNoteText] = useState(initialNote);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    setNoteText(initialNote);
  }, [initialNote]);

  const handleSaveNote = () => {
    onUpdateNote(dayId, taskId, noteText);
    setIsEditing(false);
  };

  return (
  <div className="mt-3 p-3 rounded-lg shadow-inner border dark:bg-gray-900 dark:border-blue-800 bg-blue-50 border-blue-200">
      {isEditing ? (
        <>
          <textarea
            className="w-full p-2 rounded-md dark:bg-gray-800 dark:text-gray-200 dark:border-blue-700 bg-white text-gray-800 border-blue-300 focus:ring-blue-600 focus:border-blue-600 text-sm placeholder-gray-400"
            rows="3"
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            placeholder="Add your revision notes here..."
          ></textarea>
          <div className="flex justify-end mt-2 space-x-2">
            <button onClick={handleSaveNote} className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-150 ease-in-out shadow-md">
              Save Note
            </button>
            <button onClick={() => setIsEditing(false)} className="px-4 py-2 bg-gray-700 text-white text-sm font-medium rounded-md hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-600 focus:ring-offset-2 transition duration-150 ease-in-out shadow-md">
              Cancel
            </button>
          </div>
        </>
      ) : (
        <div className="flex items-center justify-between w-full overflow-x-auto">
          <p className={`text-sm italic flex-grow pr-2 break-all whitespace-pre-line ${noteText ? 'dark:text-gray-300 text-gray-700' : 'dark:text-gray-400 text-gray-500'}`} style={{wordBreak: 'break-all'}}>
            {noteText || 'No notes yet.'}
          </p>
          <button onClick={() => setIsEditing(true)} className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-150 ease-in-out shadow-md">
            {noteText ? 'Edit Note' : 'Add Note'}
          </button>
        </div>
      )}
    </div>
  );
}