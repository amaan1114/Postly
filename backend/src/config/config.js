import "dotenv/config";

export const config = {
  port: process.env.PORT || 3000,
  uri: process.env.MONGO_URI,
  clientOrigins: (
    process.env.CLIENT_ORIGINS ||
    "http://localhost:5173,http://127.0.0.1:5173"
  )
    .split(",")
    .map((origin) => origin.trim()),
  jwtAccessSecret: process.env.JWT_ACCESS_SECRET,
  jwtRefreshSecret: process.env.JWT_REFRESH_SECRET,
  nodeEnv: process.env.NODE_ENV || "development",
}