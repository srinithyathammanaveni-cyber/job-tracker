require("dns").setServers(["8.8.8.8", "1.1.1.1"]);
require("dotenv").config();
const app = require("./app");
const connectDB = require("./config/db");

const PORT = process.env.PORT || 5000;

connectDB(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/job-tracker")
  .then(() => app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`)))
  .catch((err) => {
    console.error("Could not connect to MongoDB:", err.message);
    process.exit(1);
  });
