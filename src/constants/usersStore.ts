export interface UserAccount {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: "admin" | "user";
  joinedDate: string;
  status: "Active" | "Inactive";
  ordersCount: number;
  totalSpent: string;
}

// Global in-memory user database initialized with admin & hardcoded normal users
let usersList: UserAccount[] = [
  {
    id: "admin-1",
    name: "Admin",
    email: "admin",
    password: "admin123",
    role: "admin",
    joinedDate: "2026-01-01",
    status: "Active",
    ordersCount: 0,
    totalSpent: "$0",
  },
  {
    id: "admin-2",
    name: "Admin User",
    email: "admin@app.com",
    password: "admin123",
    role: "admin",
    joinedDate: "2026-01-01",
    status: "Active",
    ordersCount: 0,
    totalSpent: "$0",
  },
  {
    id: "user-1",
    name: "John Doe",
    email: "john@example.com",
    password: "user123",
    role: "user",
    joinedDate: "2026-05-12",
    status: "Active",
    ordersCount: 5,
    totalSpent: "$240.50",
  },
  {
    id: "user-2",
    name: "Sarah Smith",
    email: "sarah@example.com",
    password: "user123",
    role: "user",
    joinedDate: "2026-06-20",
    status: "Active",
    ordersCount: 12,
    totalSpent: "$680.00",
  },
  {
    id: "user-3",
    name: "Mansoor Ahmed",
    email: "mansoor@example.com",
    password: "user123",
    role: "user",
    joinedDate: "2026-07-15",
    status: "Active",
    ordersCount: 3,
    totalSpent: "$115.20",
  },
];

export const getUsers = (): UserAccount[] => {
  return [...usersList];
};

export const addUser = (user: Omit<UserAccount, "id" | "joinedDate" | "status" | "ordersCount" | "totalSpent">): UserAccount => {
  const newUser: UserAccount = {
    ...user,
    id: `user-${Date.now()}`,
    joinedDate: new Date().toISOString().split("T")[0],
    status: "Active",
    ordersCount: Math.floor(Math.random() * 5) + 1,
    totalSpent: `$${(Math.random() * 200 + 50).toFixed(2)}`,
  };
  // Avoid duplicate email entry if already present, update instead
  const index = usersList.findIndex((u) => u.email.toLowerCase() === user.email.toLowerCase());
  if (index !== -1) {
    usersList[index] = { ...usersList[index], ...newUser };
    return usersList[index];
  } else {
    usersList.push(newUser);
    return newUser;
  }
};

export const findUserByEmail = (email: string): UserAccount | undefined => {
  const cleanEmail = email.trim().toLowerCase();
  return usersList.find((u) => u.email.toLowerCase() === cleanEmail);
};

export const removeUser = (id: string): void => {
  usersList = usersList.filter((u) => u.id !== id);
};
