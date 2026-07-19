import { assertProductionEnvironment } from "@/lib/environment";
import { log } from "@/lib/logger";

export async function register() {
  assertProductionEnvironment();
  log("info", "application.started", { runtime: process.env.NEXT_RUNTIME ?? "nodejs", environment: process.env.NODE_ENV });
}

export async function onRequestError(error: Error, request: { path: string; method: string; headers: Headers }) {
  log("error", "request.failed", { message: error.message, path: request.path, method: request.method, requestId: request.headers.get("x-request-id") });
}
