const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const User = require("./models/User");

const seedUsers = [
  {
    name: "System Admin",
    email: "admin@company.com",
    password: "admin123",
    role: "admin",
    department: "HR",
  },
  {
    name: "Jane Manager",
    email: "manager@company.com",
    password: "manager123",
    role: "manager",
    department: "Engineering",
  },
  {
    name: "John Employee",
    email: "employee@company.com",
    password: "employee123",
    role: "employee",
    department: "Engineering",
  },
];

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected to MongoDB");

  for (const u of seedUsers) {
    const exists = await User.findOne({ email: u.email });
    if (!exists) {
      await User.create(u);
      console.log(`✓ Created user: ${u.email}`);
    } else {
      console.log(`- Already exists: ${u.email}`);
    }
  }

  console.log("\nSeeding complete!");
  console.log("----------------------------");
  console.log("Admin:    admin@company.com    / admin123");
  console.log("Manager:  manager@company.com  / manager123");
  console.log("Employee: employee@company.com / employee123");
  process.exit(0);
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
