"use client";

import { useSyncExternalStore } from "react";

const STORAGE_KEY = "demo-authed";
const listeners = new Set<() => void>();

function getSnapshot() {
  return localStorage.getItem(STORAGE_KEY) !== "false";
}

function getServerSnapshot() {
  return true;
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  return () => listeners.delete(callback);
}

function setAuthed(value: boolean) {
  localStorage.setItem(STORAGE_KEY, String(value));
  listeners.forEach((listener) => listener());
}

export function useAuth() {
  const authed = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return {
    authed,
    signIn: () => setAuthed(true),
    signOut: () => setAuthed(false),
  };
}
