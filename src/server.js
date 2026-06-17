require("dotenv").config();
const app = require("./app");

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`\n🚀 Server running on http://localhost:${PORT}`);
  console.log(`📌 Environment : ${process.env.NODE_ENV || "development"}`);
  console.log(`📖 API Docs    : http://localhost:${PORT}/api/v1\n`);
});
