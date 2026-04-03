import { generateReferralCode } from "@/lib/referral";
import {
  getOrdersFromStorage,
  getStudentsFromStorage,
  initializeStorage,
  setOrdersToStorage,
  setStudentsToStorage,
} from "@/lib/storage";
import type {
  CreateOrderInput,
  CreateStudentInput,
  Order,
  OrderItem,
  Snack,
  Student,
} from "@/types";

function ensureStorage() {
  initializeStorage();
}

export async function getSnacks(): Promise<Snack[]> {
  const response = await fetch("/mock/snacks.json", { cache: "no-store" });
  if (!response.ok) {
    throw new Error("Unable to fetch snacks");
  }

  const data = (await response.json()) as { snacks: Snack[] };
  return data.snacks;
}

export async function getStudents(): Promise<Student[]> {
  ensureStorage();
  return getStudentsFromStorage();
}

export async function getStudentById(id: string): Promise<Student> {
  ensureStorage();

  const students = getStudentsFromStorage();
  const student = students.find((entry) => entry.id === id);

  if (!student) {
    throw new Error("Student not found");
  }

  return student;
}

export async function getOrders(): Promise<Order[]> {
  ensureStorage();
  return getOrdersFromStorage();
}

export async function createStudent(input: CreateStudentInput): Promise<Student> {
  ensureStorage();

  const students = getStudentsFromStorage();

  const student: Student = {
    id: crypto.randomUUID(),
    name: input.name.trim(),
    classSection: input.classSection.trim(),
    referralCode: generateReferralCode(input.name),
    createdAt: new Date().toISOString(),
  };

  const updated = [...students, student];
  setStudentsToStorage(updated);

  return student;
}

export async function createOrder(input: CreateOrderInput): Promise<Order> {
  ensureStorage();

  const students = getStudentsFromStorage();
  const student = students.find((entry) => entry.id === input.studentId);
  if (!student) {
    throw new Error("Student not found for order");
  }

  if (input.items.length === 0) {
    throw new Error("Cart is empty");
  }

  const items: OrderItem[] = input.items.map((cartItem) => ({
    snackId: cartItem.snackId,
    snackName: cartItem.name,
    quantity: cartItem.quantity,
    price: cartItem.price,
    payableAmount: cartItem.price * cartItem.quantity,
  }));

  const totalAmount = items.reduce((sum, item) => sum + item.payableAmount, 0);

  const order: Order = {
    id: crypto.randomUUID(),
    studentId: student.id,
    studentName: student.name,
    items,
    totalAmount,
    createdAt: new Date().toISOString(),
  };

  const updatedOrders = [...getOrdersFromStorage(), order];
  setOrdersToStorage(updatedOrders);

  return order;
}
