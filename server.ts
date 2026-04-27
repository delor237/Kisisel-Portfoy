import { createServer } from "http";
import { parse } from "url";
import next from "next";

const dev = process.env.NODE_ENV !== "production";
const hostname = process.env.HOSTNAME || "0.0.0.0";
const port = parseInt(process.env.PORT || "3000", 10);

/* ── Structured JSON Logger ── */
const log = {
  info: (message: string, meta?: Record<string, unknown>) =>
    console.log(
      JSON.stringify({
        level: "info",
        timestamp: new Date().toISOString(),
        service: "kisisel-portfoy",
        message,
        ...meta,
      })
    ),
  warn: (message: string, meta?: Record<string, unknown>) =>
    console.warn(
      JSON.stringify({
        level: "warn",
        timestamp: new Date().toISOString(),
        service: "kisisel-portfoy",
        message,
        ...meta,
      })
    ),
  error: (message: string, meta?: Record<string, unknown>) =>
    console.error(
      JSON.stringify({
        level: "error",
        timestamp: new Date().toISOString(),
        service: "kisisel-portfoy",
        message,
        ...meta,
      })
    ),
};

const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const server = createServer(async (req, res) => {
    try {
      const parsedUrl = parse(req.url || "/", true);
      const startTime = Date.now();

      // Handle request through Next.js
      await handle(req, res, parsedUrl);

      // Structured access log
      log.info("request", {
        method: req.method,
        url: req.url,
        statusCode: res.statusCode,
        durationMs: Date.now() - startTime,
        userAgent: req.headers["user-agent"],
      });
    } catch (err) {
      log.error("Request handling error", {
        url: req.url,
        error: err instanceof Error ? err.message : String(err),
      });
      res.statusCode = 500;
      res.end("Internal Server Error");
    }
  });

  server.listen(port, hostname, () => {
    log.info(`Server started`, {
      hostname,
      port,
      env: process.env.NODE_ENV || "development",
      pid: process.pid,
    });
  });

  /* ── Graceful Shutdown ── */
  const shutdown = (signal: string) => {
    log.info(`Received ${signal}. Starting graceful shutdown...`);

    server.close(() => {
      log.info("HTTP server closed. Exiting.");
      process.exit(0);
    });

    // Force exit after 10 seconds if server hasn't closed
    setTimeout(() => {
      log.error("Forced shutdown after timeout.");
      process.exit(1);
    }, 10_000);
  };

  process.on("SIGTERM", () => shutdown("SIGTERM"));
  process.on("SIGINT", () => shutdown("SIGINT"));

  // Handle uncaught exceptions
  process.on("uncaughtException", (err) => {
    log.error("Uncaught exception", {
      error: err.message,
      stack: err.stack,
    });
    shutdown("uncaughtException");
  });

  process.on("unhandledRejection", (reason) => {
    log.error("Unhandled rejection", {
      reason: String(reason),
    });
  });
});
