import type { Order, Student } from "@/types";

const STORAGE_KEYS = {
  students: "canteen_students_v1",
  orders: "canteen_orders_v1",
} as const;

function hasWindow() {
  return typeof window !== "undefined";
}

function safeRead<T>(key: string, fallback: T): T {
  if (!hasWindow()) {
    return fallback;
  }

  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      return fallback;
    }

    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T) {
  if (!hasWindow()) {
    return;
  }

  window.localStorage.setItem(key, JSON.stringify(value));
}

export function initializeStorage() {
  const students = safeRead<Student[]>(STORAGE_KEYS.students, []);
  if (students.length === 0) {
    safeWrite(STORAGE_KEYS.students, []);
  }

  const orders = safeRead<Order[]>(STORAGE_KEYS.orders, []);
  if (orders.length === 0) {
    safeWrite(STORAGE_KEYS.orders, []);
  }
}

export function getStudentsFromStorage(): Student[] {
  return safeRead<Student[]>(STORAGE_KEYS.students, []);
}

export function setStudentsToStorage(students: Student[]) {
  safeWrite(STORAGE_KEYS.students, students);
}

export function getOrdersFromStorage(): Order[] {
  return safeRead<Order[]>(STORAGE_KEYS.orders, []);
}

export function setOrdersToStorage(orders: Order[]) {
  safeWrite(STORAGE_KEYS.orders, orders);
}
