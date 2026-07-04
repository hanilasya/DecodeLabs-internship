const express = require("express");
const foods = require("./data/foods");
const orders = require("./data/orders");

const app = express();
const PORT = 5000;

app.use(express.json());

/*
-----------------------------------
1) GET all foods
-----------------------------------
*/
app.get("/api/foods", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Food items fetched successfully",
    data: foods
  });
});

/*
-----------------------------------
2) GET food by ID
-----------------------------------
*/
app.get("/api/foods/:id", (req, res) => {
  const foodId = parseInt(req.params.id);
  const food = foods.find(item => item.id === foodId);

  if (!food) {
    return res.status(404).json({
      success: false,
      message: "Food item not found"
    });
  }

  res.status(200).json({
    success: true,
    message: "Food item fetched successfully",
    data: food
  });
});

/*
-----------------------------------
3) GET all orders
-----------------------------------
*/
app.get("/api/orders", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Orders fetched successfully",
    data: orders
  });
});

/*
-----------------------------------
4) POST a new order
-----------------------------------
Expected body:
{
  "customerName": "Lasya",
  "phone": "9876543210",
  "address": "Karimnagar",
  "items": [
    { "foodId": 1, "quantity": 2 },
    { "foodId": 3, "quantity": 1 }
  ],
  "paymentMethod": "Cash on Delivery"
}
-----------------------------------
*/
app.post("/api/orders", (req, res) => {
  const { customerName, phone, address, items, paymentMethod } = req.body;

  // Basic validation
  if (!customerName || customerName.trim() === "") {
    return res.status(400).json({
      success: false,
      message: "Customer name is required"
    });
  }

  if (!phone || phone.trim() === "") {
    return res.status(400).json({
      success: false,
      message: "Phone number is required"
    });
  }

  if (!address || address.trim() === "") {
    return res.status(400).json({
      success: false,
      message: "Address is required"
    });
  }

  if (!items || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({
      success: false,
      message: "At least one item is required in the order"
    });
  }

  let totalAmount = 0;
  let orderItems = [];

  for (let item of items) {
    const food = foods.find(f => f.id === item.foodId);

    if (!food) {
      return res.status(400).json({
        success: false,
        message: `Food with ID ${item.foodId} not found`
      });
    }

    if (!item.quantity || item.quantity <= 0) {
      return res.status(400).json({
        success: false,
        message: `Invalid quantity for food ID ${item.foodId}`
      });
    }

    const itemTotal = food.price * item.quantity;
    totalAmount += itemTotal;

    orderItems.push({
      foodId: food.id,
      foodName: food.name,
      price: food.price,
      quantity: item.quantity,
      itemTotal
    });
  }

  const newOrder = {
    orderId: orders.length + 1,
    customerName,
    phone,
    address,
    paymentMethod: paymentMethod || "Cash on Delivery",
    items: orderItems,
    totalAmount,
    orderStatus: "Placed"
  };

  orders.push(newOrder);

  res.status(201).json({
    success: true,
    message: "Order placed successfully",
    data: newOrder
  });
});

/*
-----------------------------------
5) Default route
-----------------------------------
*/
app.get("/", (req, res) => {
  res.send("Food Delivery Backend API is running...");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});