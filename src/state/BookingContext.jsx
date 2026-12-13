import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import { assets, assetsById } from '../data/assets';
import { estimateTotal } from '../lib/booking';

// The in-progress booking lives here so the selection survives moving between
// the home page, gallery and booking page, and a refresh. It is kept in
// localStorage on this device only; nothing is sent anywhere until the person
// presses the WhatsApp / email button on the review step.

const STORAGE_KEY = 'jpp:booking:v1';

export const emptyEvent = {
  eventType: '',
  date: '',
  startTime: '',
  duration: '4',
  guests: '',
  venue: '',
  notes: '',
};
export const emptyContact = { name: '', phone: '', email: '' };

const initial = { selected: [], event: emptyEvent, contact: emptyContact };

function reducer(state, action) {
  switch (action.type) {
    case 'toggle':
      return {
        ...state,
        selected: state.selected.includes(action.id)
          ? state.selected.filter((id) => id !== action.id)
          : [...state.selected, action.id],
      };
    case 'add':
      return state.selected.includes(action.id) ? state : { ...state, selected: [...state.selected, action.id] };
    case 'remove':
      return { ...state, selected: state.selected.filter((id) => id !== action.id) };
    case 'event':
      return { ...state, event: { ...state.event, ...action.patch } };
    case 'contact':
      return { ...state, contact: { ...state.contact, ...action.patch } };
    case 'reset':
      return initial;
    default:
      return state;
  }
}

function pickStrings(saved, template) {
  return Object.fromEntries(
    Object.keys(template).map((key) => [key, typeof saved?.[key] === 'string' ? saved[key] : template[key]]),
  );
}

function load() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? 'null');
    if (!saved) return initial;
    return {
      // Drop ids that no longer exist in the catalogue.
      selected: Array.isArray(saved.selected) ? saved.selected.filter((id) => id in assetsById) : [],
      event: pickStrings(saved.event, emptyEvent),
      contact: pickStrings(saved.contact, emptyContact),
    };
  } catch {
    return initial;
  }
}

const BookingContext = createContext(null);

export function BookingProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, load);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Private mode or storage full: the booking just won't survive a refresh.
    }
  }, [state]);

  const value = useMemo(() => {
    // Keep catalogue order so the summary and message read consistently.
    const selectedAssets = assets.filter((asset) => state.selected.includes(asset.id));
    return {
      ...state,
      selectedAssets,
      total: estimateTotal(selectedAssets, state.event.duration),
      isSelected: (id) => state.selected.includes(id),
      toggleAsset: (id) => dispatch({ type: 'toggle', id }),
      addAsset: (id) => dispatch({ type: 'add', id }),
      removeAsset: (id) => dispatch({ type: 'remove', id }),
      updateEvent: (patch) => dispatch({ type: 'event', patch }),
      updateContact: (patch) => dispatch({ type: 'contact', patch }),
      reset: () => dispatch({ type: 'reset' }),
    };
  }, [state]);

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) throw new Error('useBooking must be used inside <BookingProvider>');
  return context;
}
