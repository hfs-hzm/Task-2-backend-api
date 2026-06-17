// Simulated in-memory database
// In a real project this would connect to MongoDB / PostgreSQL

let users = [
  {
    id: 1,
    name: "Alice Rahman",
    email: "alice@example.com",
    role: "admin",
    createdAt: "2024-01-10T08:00:00Z",
  },
  {
    id: 2,
    name: "Bob Perera",
    email: "bob@example.com",
    role: "user",
    createdAt: "2024-02-14T10:30:00Z",
  },
];

let products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 49.99,
    category: "electronics",
    stock: 120,
    createdAt: "2024-01-15T09:00:00Z",
  },
  {
    id: 2,
    name: "Mechanical Keyboard",
    price: 89.99,
    category: "electronics",
    stock: 45,
    createdAt: "2024-02-20T11:00:00Z",
  },
  {
    id: 3,
    name: "Desk Lamp",
    price: 24.99,
    category: "furniture",
    stock: 200,
    createdAt: "2024-03-01T14:00:00Z",
  },
];

let nextUserId = 3;
let nextProductId = 4;

module.exports = {
  users,
  products,
  getNextUserId: () => nextUserId++,
  getNextProductId: () => nextProductId++,
};
