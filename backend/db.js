// backend/db.js

const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const ObjectId = Schema.ObjectId;

// User Schema
const User = new Schema({
  firstname: {
    type: String,
    lowercase: true,
  },
  lastname: {
    type: String,
    lowercase: true,
  },
  email: {
    type: String,
    unique: true,
    lowercase: true,
  },
  hpassword: String,
  password: String,
});

// Account Schema
const Account = new Schema({
  userId: {
    type: ObjectId,
    required: true,
    ref: "users",
  },
  balance: {
    type: Number,
    required: true,
  },
});

const UserModel = mongoose.model("users", User);
const AccountModel = mongoose.model("account", Account);

module.exports = {
  UserModel,
  AccountModel,
};
