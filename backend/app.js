const express = require("express");
const cors = require("cors");

const {
  notFound,
  errorHandler,
} = require("./middleware/errorMiddleware");

const allowedOrigins = Array.from(
  new Set(
    [
      "http://localhost:5173",
      "https://bexford-hub-frontend.vercel.app",
      ...(process.env.CLIENT_URL || "").split(","),
    ]
      .map((origin) => origin.trim().replace(/\/+$/, ""))
      .filter(Boolean)
  )
);

const app = express();
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);
      const normalized = origin.replace(/\/+$/, "");
      if (allowedOrigins.includes(normalized)) {
        return callback(null, true);
      }
      return callback(null, false);
    },
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Business Management API is running",
  });
});
app.use("/api/auth", require("./routes/authsRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/customers", require("./routes/customersRoutes"));
app.use("/api/dashboard", require("./routes/dashBoardRoutes"));
app.use("/api/employees", require("./routes/employeeRoutes"));
app.use("/api/enquiries", require("./routes/enquiryRoutes"));
app.use("/api/notifications", require("./routes/notificationRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));
app.use("/api/payments", require("./routes/paymentsRoutes"));
app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/services", require("./routes/serviceRoutes"));
app.use("/api/tasks", require("./routes/taskRoutes"));

app.use(notFound);
app.use(errorHandler);

module.exports = app;
