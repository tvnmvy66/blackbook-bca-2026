import winston from "winston";

const { combine, timestamp, printf, errors, json } = winston.format;

const logFormat = printf(({ level, message, timestamp, stack }) => {
  return `${timestamp} [${level}]: ${stack || message}`;
});

const logger = winston.createLogger({
  level: "info",
  format: combine(
    timestamp(),
    errors({ stack: true }),
    json()
  ),
  defaultMeta: { service: "api" },
  transports: [
    // 🔥 Errors go here
    new winston.transports.File({
      filename: "logs/error.log",
      level: "error",
    }),

    // 📦 Everything else
    new winston.transports.File({
      filename: "logs/combined.log",
    }),
  ],
});

// Dev console logs (NOT prod-only silence)
if (process.env.NODE_ENV !== "production") {
  logger.add(
    new winston.transports.Console({
      format: combine(timestamp(), logFormat),
    })
  );
}

export default logger;
