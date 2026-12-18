import "dotenv/config";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import { content } from "./content.js";
import { addSubmission, listSubmissions } from "./store.js";
import { createReference, validateEnquiry, validateRegistration } from "./validate.js";

const app = express();
const PORT = Number(process.env.PORT) || 4000;
const ADMIN_KEY = process.env.ADMIN_KEY || "change-me-in-production";
const allowedOrigins = (process.env.CORS_ORIGIN || "http://localhost:3000")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.disable("x-powered-by");
app.set("trust proxy", 1);
app.use(helmet());
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
      return callback(new Error("Origin not allowed"));
    },
  }),
);
app.use(express.json({ limit: "32kb" }));

/* A small in-memory limiter for the public form endpoints. */
const formHits = new Map();
function rateLimit(req, res, next) {
  const key = req.ip || "unknown";
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const hits = (formHits.get(key) || []).filter((time) => now - time < windowMs);
  if (hits.length >= 8) {
    return res.status(429).json({
      ok: false,
      message: "Too many submissions. Please wait a few minutes and try again.",
    });
  }
  hits.push(now);
  formHits.set(key, hits);
  if (formHits.size > 5000) formHits.clear();
  return next();
}

app.get("/api", (_req, res) => {
  res.json({
    name: "Global English Academy API",
    version: "1.0.0",
    endpoints: [
      "GET /api/health",
      "GET /api/site",
      "GET /api/home",
      "GET /api/about",
      "GET /api/courses",
      "GET /api/courses/:slug",
      "GET /api/teachers",
      "GET /api/timetable",
      "GET /api/fees",
      "GET /api/resources",
      "GET /api/achievements",
      "GET /api/contact",
      "POST /api/registrations",
      "POST /api/enquiries",
      "GET /api/admin/submissions?type=registrations (x-admin-key header)",
    ],
  });
});

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "gea-api", time: new Date().toISOString() });
});

app.get("/api/site", (_req, res) => res.json(content.site));
app.get("/api/home", (_req, res) => res.json(content.home));
app.get("/api/about", (_req, res) => res.json(content.about));
app.get("/api/teachers", (_req, res) => res.json(content.teachers));
app.get("/api/timetable", (_req, res) => res.json(content.timetable));
app.get("/api/fees", (_req, res) => res.json(content.fees));
app.get("/api/resources", (_req, res) => res.json(content.resources));
app.get("/api/achievements", (_req, res) => res.json(content.achievements));
app.get("/api/contact", (_req, res) => res.json(content.contact));

app.get("/api/courses", (_req, res) => {
  res.json(content.programmes);
});

app.get("/api/courses/:slug", (req, res) => {
  const programme = content.programmes.find((item) => item.slug === req.params.slug);
  if (!programme) {
    return res.status(404).json({ ok: false, message: "Programme not found." });
  }
  return res.json(programme);
});

app.post("/api/registrations", rateLimit, async (req, res, next) => {
  try {
    const result = validateRegistration(req.body ?? {}, content.programmes);
    if (!result.valid) {
      return res.status(400).json({
        ok: false,
        message: "Please check the highlighted fields.",
        errors: result.errors,
      });
    }

    const registration = {
      id: createReference(),
      ...result.values,
      status: "new",
      createdAt: new Date().toISOString(),
    };
    await addSubmission("registrations", registration);

    return res.status(201).json({
      ok: true,
      reference: registration.id,
      message: "Registration received. We will be in touch within one working day.",
    });
  } catch (error) {
    return next(error);
  }
});

app.post("/api/enquiries", rateLimit, async (req, res, next) => {
  try {
    const result = validateEnquiry(req.body ?? {});
    if (!result.valid) {
      return res.status(400).json({
        ok: false,
        message: "Please check the highlighted fields.",
        errors: result.errors,
      });
    }

    const enquiry = {
      id: createReference("GEA"),
      ...result.values,
      status: "new",
      createdAt: new Date().toISOString(),
    };
    await addSubmission("enquiries", enquiry);

    return res.status(201).json({
      ok: true,
      reference: enquiry.id,
      message: "Thank you. We will reply within one working day.",
    });
  } catch (error) {
    return next(error);
  }
});

app.get("/api/admin/submissions", async (req, res, next) => {
  if (req.get("x-admin-key") !== ADMIN_KEY) {
    return res.status(401).json({ ok: false, message: "Unauthorised." });
  }
  const type = req.query.type === "enquiries" ? "enquiries" : "registrations";
  try {
    const items = await listSubmissions(type);
    return res.json({ ok: true, type, count: items.length, items });
  } catch (error) {
    return next(error);
  }
});

app.use((req, res) => {
  res.status(404).json({ ok: false, message: `No route for ${req.method} ${req.path}` });
});

app.use((error, _req, res, _next) => {
  console.error("[api] unhandled error:", error.message);
  res.status(error.message === "Origin not allowed" ? 403 : 500).json({
    ok: false,
    message: "Something went wrong. Please try again or email us directly.",
  });
});

app.listen(PORT, () => {
  console.log(`[api] Global English Academy API listening on http://localhost:${PORT}`);
  if (ADMIN_KEY === "change-me-in-production") {
    console.warn("[api] Set ADMIN_KEY in backend/.env before deploying to production.");
  }
});
