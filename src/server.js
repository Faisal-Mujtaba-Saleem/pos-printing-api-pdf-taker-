// server.js
require("dotenv").config();
const app = require("./app");

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 POS printer server is running on http://localhost:${PORT}`);
});