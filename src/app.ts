import dotenv from "dotenv";
dotenv.config();

import app from "./index";

const PORT = process.env.PORT || 8888;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
