
const jsonServer = require("json-server");
const server = jsonServer.create();
const router = jsonServer.router({
  product: [
    {
      id: 1,
      product_name: "iPhone 14 Pro",
      price: 28000000,
      quantity: 10,
      created_at: "2025-01-10"
    },
    {
      id: 2,
      product_name: "Samsung Galaxy S23",
      price: 24000000,
      quantity: 15,
      created_at: "2025-01-12"
    },
    {
      id: 3,
      product_name: "MacBook Air M2",
      price: 32000000,
      quantity: 8,
      created_at: "2025-01-15"
    },
    {
      id: 4,
      product_name: "iPad Pro 12.9",
      price: 27000000,
      quantity: 12,
      created_at: "2025-01-18"
    },
    {
      id: 5,
      product_name: "Apple Watch Ultra",
      price: 18000000,
      quantity: 20,
      created_at: "2025-01-20"
    }
  ]
});
const middlewares = jsonServer.defaults();

server.use(middlewares);
server.use(router);

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`JSON Server is running at http://localhost:${PORT}/product`);
});
