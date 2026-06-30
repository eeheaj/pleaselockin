const STORE_KEY = "cute-habit-tracker:v1";
const SESSION_KEY = "cute-habit-tracker:session-user-id";

const emptyState = {
  users: [],
  habits: [],
  logs: []
};

function cloneEmptyState() {
  return {
    users: [],
    habits: [],
    logs: []
  };
}

function canUseStorage() {
  return typeof window !== "undefined" && Boolean(window.localStorage);
}

function readState() {
  if (!canUseStorage()) {
    return cloneEmptyState();
  }

  const raw = window.localStorage.getItem(STORE_KEY);
  if (!raw) {
    return cloneEmptyState();
  }

  try {
    return { ...emptyState, ...JSON.parse(raw) };
  } catch {
    return cloneEmptyState();
  }
}

function writeState(nextState) {
  if (!canUseStorage()) {
    return;
  }
  window.localStorage.setItem(STORE_KEY, JSON.stringify(nextState));
}

function withState(updater) {
  const state = readState();
  const result = updater(state);
  writeState(state);
  return result;
}

export function makeId(prefix) {
  const suffix =
    window.crypto?.randomUUID?.() ??
    `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
  return `${prefix}_${suffix}`;
}

export function getSessionUserId() {
  return canUseStorage() ? window.localStorage.getItem(SESSION_KEY) : null;
}

export function setSessionUserId(userId) {
  if (canUseStorage()) {
    window.localStorage.setItem(SESSION_KEY, userId);
  }
}

export function clearSession() {
  if (canUseStorage()) {
    window.localStorage.removeItem(SESSION_KEY);
  }
}

export function getUserById(userId) {
  return readState().users.find((user) => user.id === userId) ?? null;
}

export function findUserByUniqueId(uniqueId) {
  return readState().users.find((user) => user.unique_login_id === uniqueId) ?? null;
}

export function createUser(userInput) {
  return withState((state) => {
    const user = {
      id: makeId("user"),
      unique_login_id: userInput.unique_login_id,
      password_hash: userInput.password_hash,
      password_salt: userInput.password_salt,
      created_at: new Date().toISOString()
    };
    state.users.push(user);
    return user;
  });
}

export function listHabits(userId) {
  return readState()
    .habits.filter((habit) => habit.user_id === userId)
    .sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
}

export function saveHabit(userId, habitInput) {
  return withState((state) => {
    if (habitInput.id) {
      const index = state.habits.findIndex(
        (habit) => habit.id === habitInput.id && habit.user_id === userId
      );
      if (index === -1) {
        throw new Error("Habit not found.");
      }
      state.habits[index] = {
        ...state.habits[index],
        habit_name: habitInput.habit_name,
        daily_goal_minutes: habitInput.daily_goal_minutes,
        neutral_threshold_minutes: habitInput.neutral_threshold_minutes,
        green_threshold_minutes: habitInput.green_threshold_minutes,
        color: habitInput.color,
        note: habitInput.note
      };
      return state.habits[index];
    }

    const habit = {
      id: makeId("habit"),
      user_id: userId,
      habit_name: habitInput.habit_name,
      daily_goal_minutes: habitInput.daily_goal_minutes,
      neutral_threshold_minutes: habitInput.neutral_threshold_minutes,
      green_threshold_minutes: habitInput.green_threshold_minutes,
      color: habitInput.color,
      note: habitInput.note,
      created_at: new Date().toISOString()
    };
    state.habits.push(habit);
    return habit;
  });
}

export function deleteHabit(userId, habitId) {
  withState((state) => {
    state.habits = state.habits.filter(
      (habit) => !(habit.id === habitId && habit.user_id === userId)
    );
    state.logs = state.logs.filter(
      (log) => !(log.habit_id === habitId && log.user_id === userId)
    );
  });
}

export function listLogs(userId) {
  return readState().logs.filter((log) => log.user_id === userId);
}

export function getLogForHabitDate(userId, habitId, logDate) {
  return (
    readState().logs.find(
      (log) =>
        log.user_id === userId && log.habit_id === habitId && log.log_date === logDate
    ) ?? null
  );
}

export function upsertHabitLog(userId, logInput) {
  return withState((state) => {
    const existingIndex = state.logs.findIndex(
      (log) =>
        log.user_id === userId &&
        log.habit_id === logInput.habit_id &&
        log.log_date === logInput.log_date
    );

    const nextLog = {
      user_id: userId,
      habit_id: logInput.habit_id,
      log_date: logInput.log_date,
      minutes_spent: logInput.minutes_spent,
      completed: logInput.completed,
      sticker_level: logInput.sticker_level,
      sticker_emoji: logInput.sticker_emoji,
      note: logInput.note,
      created_at: new Date().toISOString()
    };

    if (existingIndex >= 0) {
      state.logs[existingIndex] = {
        ...state.logs[existingIndex],
        ...nextLog,
        created_at: state.logs[existingIndex].created_at
      };
      return state.logs[existingIndex];
    }

    const log = {
      id: makeId("log"),
      ...nextLog
    };
    state.logs.push(log);
    return log;
  });
}

