const express = require("express");
const mongoose=require("mongoose");
const { DB_URL } = require("./config");
const { router } = require("./routes");
const { userRouter } = require("./routes/user");
const cors = require('cors');
const { accountRouter } = require("./routes/account");

async function connectDB(){
    try{
        await mongoose.connect(DB_URL, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        console.log("✅ Connected To The New DataBase");
    }
    catch (error) {
        console.log("❌ Error in Connecting to the DataBase:", error);
    }
}
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/v1", router);

app.listen(3000, () => {
    console.log("🚀 Server is running on port 3000");
});

