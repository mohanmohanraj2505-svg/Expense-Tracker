// server/models/Expense.js
const mongoose = require("mongoose");
const expenseSchema = new mongoose.Schema(
{
title: { type: String, required: [true, "Title is required"], trim: true },
amount: {
type: Number,
required: [true, "Amount is required"],
min: [1, "Amount must be at least 1"],
},
category: {
type: String,
enum: {
values: ["Food", "Travel", "Bills", "Shopping", "Other"],
message: "Choose a category from the list",
},
default: "Other",
},
date: { type: Date, required: [true, "Date is required"] },
},
{ timestamps: true }
);
module.exports = mongoose.model("Expense", expenseSchema);