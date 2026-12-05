import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  INITIAL_EVENTS,
  INITIAL_REGISTERED_IDS,
  INITIAL_SAVED_IDS,
  INITIAL_USERS,
} from '../data/mockData';

const STORAGE_KEYS = {
  EVENTS: '@eventhub_events_v1',
  USERS: '@eventhub_users_v1',
  CURRENT_USER: '@eventhub_current_user_v1',
  SAVED_PREFIX: '@eventhub_saved_ids_v1_',
  REGISTERED_PREFIX: '@eventhub_registered_ids_v1_',
};

function getDefaultUserLists(userId) {
  if (userId === 'user-student-1') {
    return {
      saved: INITIAL_SAVED_IDS,
      registered: INITIAL_REGISTERED_IDS,
    };
  }
  return { saved: [], registered: [] };
}

const EventContext = createContext(null);

export function EventProvider({ children }) {
  const [events, setEvents] = useState(INITIAL_EVENTS);
  const [users, setUsers] = useState(INITIAL_USERS);
  const [currentUser, setCurrentUser] = useState(null);
  const [savedEventIds, setSavedEventIds] = useState([]);
  const [registeredEventIds, setRegisteredEventIds] = useState([]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    let mounted = true;
    async function hydrate() {
      try {
        const [storedEvents, storedUsers, storedUser] = await Promise.all([
          AsyncStorage.getItem(STORAGE_KEYS.EVENTS),
          AsyncStorage.getItem(STORAGE_KEYS.USERS),
          AsyncStorage.getItem(STORAGE_KEYS.CURRENT_USER),
        ]);

        if (!mounted) return;

        if (storedEvents) setEvents(JSON.parse(storedEvents));
        if (storedUsers) setUsers(JSON.parse(storedUsers));
        if (storedUser) {
          const parsedUser = JSON.parse(storedUser);
          setCurrentUser(parsedUser);
          const defaults = getDefaultUserLists(parsedUser.id);
          const [storedSaved, storedRegistered] = await Promise.all([
            AsyncStorage.getItem(STORAGE_KEYS.SAVED_PREFIX + parsedUser.id),
            AsyncStorage.getItem(STORAGE_KEYS.REGISTERED_PREFIX + parsedUser.id),
          ]);
          if (!mounted) return;
          setSavedEventIds(storedSaved ? JSON.parse(storedSaved) : defaults.saved);
          setRegisteredEventIds(
            storedRegistered ? JSON.parse(storedRegistered) : defaults.registered
          );
        }
      } catch (err) {
        console.warn('EventHub hydration warning:', err);
      } finally {
        if (mounted) setIsHydrated(true);
      }
    }
    hydrate();
    return () => {
      mounted = false;
    };
  }, []);

  const persist = async (key, value) => {
    try {
      if (value === null) {
        await AsyncStorage.removeItem(key);
      } else {
        await AsyncStorage.setItem(key, JSON.stringify(value));
      }
    } catch (err) {
      console.warn('EventHub persistence warning:', err);
    }
  };

  const login = async (email, password) => {
    const normalizedEmail = email.trim().toLowerCase();
    const matched = users.find(
      (u) => u.email.toLowerCase() === normalizedEmail && u.password === password
    );
    if (!matched) {
      return {
        success: false,
        error: 'Invalid email or password. Please check your credentials.',
      };
    }
    const defaults = getDefaultUserLists(matched.id);
    const [storedSaved, storedRegistered] = await Promise.all([
      AsyncStorage.getItem(STORAGE_KEYS.SAVED_PREFIX + matched.id),
      AsyncStorage.getItem(STORAGE_KEYS.REGISTERED_PREFIX + matched.id),
    ]);
    setCurrentUser(matched);
    setSavedEventIds(storedSaved ? JSON.parse(storedSaved) : defaults.saved);
    setRegisteredEventIds(
      storedRegistered ? JSON.parse(storedRegistered) : defaults.registered
    );
    await persist(STORAGE_KEYS.CURRENT_USER, matched);
    return { success: true, user: matched };
  };

  const signUp = async ({ name, email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const exists = users.some((u) => u.email.toLowerCase() === normalizedEmail);
    if (exists) {
      return {
        success: false,
        error: 'An account with this email already exists.',
      };
    }
    const newUser = {
      id: `user-${Date.now()}`,
      name: name.trim(),
      email: normalizedEmail,
      password,
      role: 'student',
      department: 'Computer Science',
      semester: '1st Semester',
      studentId: `CS-2026-${Math.floor(100 + Math.random() * 899)}`,
      avatar:
        'https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=300&q=80',
    };
    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    setCurrentUser(newUser);
    setSavedEventIds([]);
    setRegisteredEventIds([]);
    await Promise.all([
      persist(STORAGE_KEYS.USERS, updatedUsers),
      persist(STORAGE_KEYS.CURRENT_USER, newUser),
      persist(STORAGE_KEYS.SAVED_PREFIX + newUser.id, []),
      persist(STORAGE_KEYS.REGISTERED_PREFIX + newUser.id, []),
    ]);
    return { success: true, user: newUser };
  };

  const logout = async () => {
    setCurrentUser(null);
    setSavedEventIds([]);
    setRegisteredEventIds([]);
    await persist(STORAGE_KEYS.CURRENT_USER, null);
  };

  const toggleSaveEvent = async (eventId) => {
    if (!currentUser) return false;
    const isSaved = savedEventIds.includes(eventId);
    const updated = isSaved
      ? savedEventIds.filter((id) => id !== eventId)
      : [...savedEventIds, eventId];
    setSavedEventIds(updated);
    await persist(STORAGE_KEYS.SAVED_PREFIX + currentUser.id, updated);
    return !isSaved;
  };

  const registerForEvent = async (eventId) => {
    if (!currentUser || registeredEventIds.includes(eventId)) return false;
    const updatedReg = [...registeredEventIds, eventId];
    const updatedEvents = events.map((evt) =>
      evt.id === eventId && evt.availableSeats > 0
        ? { ...evt, availableSeats: evt.availableSeats - 1 }
        : evt
    );
    setRegisteredEventIds(updatedReg);
    setEvents(updatedEvents);
    await Promise.all([
      persist(STORAGE_KEYS.REGISTERED_PREFIX + currentUser.id, updatedReg),
      persist(STORAGE_KEYS.EVENTS, updatedEvents),
    ]);
    return true;
  };

  const cancelRegistration = async (eventId) => {
    if (!currentUser || !registeredEventIds.includes(eventId)) return false;
    const updatedReg = registeredEventIds.filter((id) => id !== eventId);
    const updatedEvents = events.map((evt) =>
      evt.id === eventId && evt.availableSeats < evt.totalCapacity
        ? { ...evt, availableSeats: evt.availableSeats + 1 }
        : evt
    );
    setRegisteredEventIds(updatedReg);
    setEvents(updatedEvents);
    await Promise.all([
      persist(STORAGE_KEYS.REGISTERED_PREFIX + currentUser.id, updatedReg),
      persist(STORAGE_KEYS.EVENTS, updatedEvents),
    ]);
    return true;
  };

  const createEvent = async (eventData) => {
    if (currentUser?.role !== 'admin') {
      return { success: false, error: 'Unauthorized action.' };
    }
    const newEvent = {
      ...eventData,
      id: `evt-${Date.now()}`,
      featured: Boolean(eventData.featured),
      status: 'upcoming',
    };
    const updatedEvents = [newEvent, ...events];
    setEvents(updatedEvents);
    await persist(STORAGE_KEYS.EVENTS, updatedEvents);
    return { success: true, event: newEvent };
  };

  const updateEvent = async (eventId, updatedData) => {
    if (currentUser?.role !== 'admin') {
      return { success: false, error: 'Unauthorized action.' };
    }
    const updatedEvents = events.map((evt) =>
      evt.id === eventId ? { ...evt, ...updatedData } : evt
    );
    setEvents(updatedEvents);
    await persist(STORAGE_KEYS.EVENTS, updatedEvents);
    return { success: true };
  };

  const deleteEvent = async (eventId) => {
    if (currentUser?.role !== 'admin') {
      return { success: false, error: 'Unauthorized action.' };
    }
    const updatedEvents = events.filter((evt) => evt.id !== eventId);
    const updatedSaved = savedEventIds.filter((id) => id !== eventId);
    const updatedReg = registeredEventIds.filter((id) => id !== eventId);
    setEvents(updatedEvents);
    setSavedEventIds(updatedSaved);
    setRegisteredEventIds(updatedReg);
    await Promise.all([
      persist(STORAGE_KEYS.EVENTS, updatedEvents),
      persist(STORAGE_KEYS.SAVED_IDS, updatedSaved),
      persist(STORAGE_KEYS.REGISTERED_IDS, updatedReg),
    ]);
    return { success: true };
  };

  const value = {
    events,
    currentUser,
    savedEventIds,
    registeredEventIds,
    isHydrated,
    login,
    signUp,
    logout,
    toggleSaveEvent,
    registerForEvent,
    cancelRegistration,
    createEvent,
    updateEvent,
    deleteEvent,
  };

  return <EventContext.Provider value={value}>{children}</EventContext.Provider>;
}

export function useEvents() {
  const ctx = useContext(EventContext);
  if (!ctx) {
    throw new Error('useEvents must be used within an EventProvider');
  }
  return ctx;
}
