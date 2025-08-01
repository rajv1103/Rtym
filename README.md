# Build a basic version of Rtym

# 🚀 Full Stack Project Setup

This guide walks you through running the **frontend**, initializing a **MongoDB replica set via Docker**, and starting the **backend server** with environment variables.

---

## 📦 Prerequisites

- Node.js and npm installed
- Docker & Docker Compose installed
- Project structure:

## Tech. Stack Used

* JavScript
* NodeJS
* Express
* React JS
* MongoDB

## Library's Used

* jsonwebtokens - For Generating Toknes
* bcryptjs - For Hashing and Salting the Passwords
* mongoose - To Interact with the MongoDB Database
* zod -  For Input Validation
* cors - To Manage the Cross Origin Request Since Backend & Frontent Run Diffrently
* react-router-dom - To Manage the Routing in React Application
* axios -  To Communicate with the Backend
* nodemon - For Local Development Purpose

## Exposed API's

```json
http://localhost:3000/api/v1/user/signup
http://localhost:3000/api/v1/user/signin
http://localhost:3000/api/v1/user/test
http://localhost:3000/api/v1/user/
http://localhost:3000/api/v1/user/bulk/?filter=
http://localhost:3000/api/v1/account/balance
http://localhost:3000/api/v1/account/transfer
```
---

## KEYS 
Enter your mongo url and jwt secret key in backend/config.js
## 🌐 Frontend Setup

1. Navigate to the frontend directory:

 cd frontend
npm install

2. Build the custom MongoDB image:
cd ..
docker build -t mongo-rs .
 
 3. docker run -d --name mongo-rs -p 27017:27017 mongo-rs


## 🌐 Backend  Setup
cd ../backend
node index.js
✅ Connected To The New DataBase
🚀 Server is running on port 3000
