import envConfig from "./config/env.config";
import app from "./index";

app
  .listen(envConfig.PORT, () => {
    console.log(`Server running on port ${envConfig.PORT}`);
  })
  .on("error", (err) => {
    console.error(err);
    process.exit(1);
  });
