import React, { createContext, useReducer, useEffect } from 'react';

// --- 1. Context, Reducer, and Initial State ---

export const DailyChecklistContext = createContext();

const initialDailyChecklistState = {
  days: [],
};

function dailyChecklistReducer(state, action) {
  // ... (keep the full reducer logic from the original file here)
  let newState;
  switch (action.type) {
    case 'ADD_DAY':
      if (state.days.some(day => day.date === action.payload.date)) {
        return state;
      }
      newState = {
        ...state,
        days: [
          ...state.days,
          {
            id: `day-${Date.now()}`,
            date: action.payload.date,
            isExpanded: true,
            tasks: [],
          },
        ].sort((a, b) => new Date(a.date) - new Date(b.date)),
      };
      break;
    case 'DELETE_DAY':
      newState = {
        ...state,
        days: state.days.filter(day => day.id !== action.payload),
      };
      break;
    case 'CLEAR_ALL_DAYS':
      newState = { ...state, days: [] };
      break;
    case 'ADD_TASK':
      newState = {
        ...state,
        days: state.days.map((day) =>
          day.id === action.payload.dayId
            ? {
                ...day,
                tasks: [
                  ...day.tasks,
                  {
                    id: `task-${Date.now()}`,
                    text: action.payload.taskText,
                    completed: false,
                    note: '',
                  },
                ],
              }
            : day
        ),
      };
      break;
    case 'DELETE_TASK':
      newState = {
        ...state,
        days: state.days.map(day =>
          day.id === action.payload.dayId
            ? { ...day, tasks: day.tasks.filter(task => task.id !== action.payload.taskId) }
            : day
        ),
      };
      break;
    case 'TOGGLE_TASK_COMPLETED':
      newState = {
        ...state,
        days: state.days.map((day) =>
          day.id === action.payload.dayId
            ? { ...day, tasks: day.tasks.map((task) =>
                task.id === action.payload.taskId ? { ...task, completed: !task.completed } : task
              )}
            : day
        ),
      };
      break;
    case 'UPDATE_TASK_NOTE':
        newState = {
            ...state,
            days: state.days.map((day) =>
              day.id === action.payload.dayId
                ? {
                    ...day,
                    tasks: day.tasks.map((task) =>
                      task.id === action.payload.taskId ? { ...task, note: action.payload.note } : task
                    ),
                  }
                : day
            ),
        };
        break;
    case 'TOGGLE_DAY_EXPANSION':
      newState = {
        ...state,
        days: state.days.map((day) =>
          day.id === action.payload.dayId ? { ...day, isExpanded: !day.isExpanded } : day
        ),
      };
      break;
    case 'SET_INITIAL_STATE':
      newState = action.payload;
      break;
    default:
      throw new Error(`Unhandled action type: ${action.type}`);
  }
  return newState;
}

function useDailyChecklistState() {
  const [state, dispatch] = useReducer(
    dailyChecklistReducer,
    initialDailyChecklistState,
    (initial) => {
      try {
        const storedState = localStorage.getItem('dailyChecklistApp');
        if (storedState) {
          const parsedState = JSON.parse(storedState);
          return { ...parsedState, days: parsedState.days.sort((a, b) => new Date(a.date) - new Date(b.date)) };
        }
        return initial;
      } catch (error) {
        console.error("Failed to read or parse localStorage:", error);
        return initial;
      }
    }
  );

  useEffect(() => {
    try {
      localStorage.setItem('dailyChecklistApp', JSON.stringify(state));
    } catch (error) {
      console.error("Failed to write to localStorage:", error);
    }
  }, [state]);

  return [state, dispatch];
}

// --- 2. Provider Component ---

export function DailyChecklistProvider({ children }) {
  const [state, dispatch] = useDailyChecklistState();

  return (
    <DailyChecklistContext.Provider value={{ state, dispatch }}>
      {children}
    </DailyChecklistContext.Provider>
  );
}