import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { getLogicalDateString, calculateCurrentDay } from '../utils/dateUtils';

const ChallengeContext = createContext();

const initialState = {
  isActive: false,
  startDate: null,
  failed: false,
  failReason: null,
  days: {}, // { '2023-10-05': { workout1: true, workout2: false, water: 0.5, read: false, photo: false, diet: false, frictionLog: '' } }
};

const INITIAL_DAY_STATE = {
  workout1: false,
  workout1Type: '',
  workout2: false,
  workout2Type: '',
  waterLiters: 0,
  read: false,
  readLog: '',
  photo: false,
  diet: false,
  frictionLog: '',
  weight: null,
  nsv: '', // non scale victories
  dayFinished: false,
  supplements: {},
  prayers: {
    fajr: false,
    dhuhr: false,
    asr: false,
    maghrib: false,
    isha: false
  }
};

function challengeReducer(state, action) {
  const today = getLogicalDateString();
  const currentDayState = state.days[today] || { ...INITIAL_DAY_STATE };

  switch (action.type) {
    case 'START_CHALLENGE':
      return {
        ...initialState,
        isActive: true,
        startDate: getLogicalDateString(),
        days: { [getLogicalDateString()]: { ...INITIAL_DAY_STATE } }
      };
      
    case 'FAIL_CHALLENGE':
      return {
        ...state,
        isActive: false,
        failed: true,
        failReason: action.payload || 'Failed to complete the Daily Six.'
      };

    case 'TOGGLE_PRAYER': {
      const { prayer } = action.payload;
      const currentPrayers = currentDayState.prayers || { fajr: false, dhuhr: false, asr: false, maghrib: false, isha: false };
      return {
        ...state,
        days: {
          ...state.days,
          [today]: {
            ...currentDayState,
            prayers: {
              ...currentPrayers,
              [prayer]: !currentPrayers[prayer]
            }
          }
        }
      };
    }

    case 'TOGGLE_SUPPLEMENT': {
      const { supplement } = action.payload;
      const currentSupplements = currentDayState.supplements || {};
      return {
        ...state,
        days: {
          ...state.days,
          [today]: {
            ...currentDayState,
            supplements: {
              ...currentSupplements,
              [supplement]: !currentSupplements[supplement]
            }
          }
        }
      };
    }

    case 'TOGGLE_TASK': {
      const { task, value } = action.payload;
      return {
        ...state,
        days: {
          ...state.days,
          [today]: {
            ...currentDayState,
            [task]: value !== undefined ? value : !currentDayState[task]
          }
        }
      };
    }

    case 'UPDATE_WATER':
      return {
        ...state,
        days: {
          ...state.days,
          [today]: { ...currentDayState, waterLiters: action.payload }
        }
      };

    case 'FINISH_DAY':
      return {
        ...state,
        days: {
          ...state.days,
          [today]: { ...currentDayState, dayFinished: true }
        }
      };

    case 'LOG_READING':
      return {
        ...state,
        days: {
          ...state.days,
          [today]: { ...currentDayState, read: true, readLog: action.payload }
        }
      };
      
    case 'LOG_FRICTION':
      return {
        ...state,
        days: {
          ...state.days,
          [today]: { ...currentDayState, diet: true, frictionLog: action.payload }
        }
      };
      
    case 'LOG_WEIGHT':
      return {
        ...state,
        days: {
          ...state.days,
          [today]: { ...currentDayState, weight: action.payload }
        }
      };

    default:
      return state;
  }
}

export function ChallengeProvider({ children }) {
  const [state, dispatch] = useReducer(challengeReducer, initialState, (initial) => {
    try {
      const saved = localStorage.getItem('75hard_state');
      return saved ? JSON.parse(saved) : initial;
    } catch (e) {
      return initial;
    }
  });

  useEffect(() => {
    localStorage.setItem('75hard_state', JSON.stringify(state));
  }, [state]);

  const currentDayNum = state.isActive ? calculateCurrentDay(state.startDate) : 0;
  const logicalDateStr = getLogicalDateString();
  const todayData = state.days[logicalDateStr] || INITIAL_DAY_STATE;

  const value = {
    state,
    todayData,
    currentDayNum,
    dispatch
  };

  return (
    <ChallengeContext.Provider value={value}>
      {children}
    </ChallengeContext.Provider>
  );
}

export function useChallenge() {
  return useContext(ChallengeContext);
}
