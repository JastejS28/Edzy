export interface Snack {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
}

export interface Student {
  id: string;
  name: string;
  classSection: string;
  referralCode: string;
  createdAt: string;
}

export interface CartItem {
  snackId: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
}

export interface OrderItem {
  snackId: string;
  snackName: string;
  quantity: number;
  price: number;
  payableAmount: number;
}

export interface Order {
  id: string;
  studentId: string;
  studentName: string;
  items: OrderItem[];
  totalAmount: number;
  createdAt: string;
}

export interface CreateStudentInput {
  name: string;
  classSection: string;
}

export interface CreateOrderInput {
  studentId: string;
  items: CartItem[];
}
