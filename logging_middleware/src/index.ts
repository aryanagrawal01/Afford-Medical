import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

type Stack = "frontend" | "backend";
type Level = "debug" | "info" | "warn" | "error" | "fatal";
type Package =
  | "api"
  | "component"
  | "hook"
  | "page"
  | "state"
  | "style"
  | "auth"
  | "config"
  | "middleware"
  | "utils";

export const Log = async (
  stack: Stack,
  level: Level,
  pkg: Package | string,
  message: string
): Promise<void> => {
  try {
    // For frontend, the token might be provided via an environment variable differently (e.g. VITE_ACCESS_TOKEN)
    // Here we check both ACCESS_TOKEN and VITE_ACCESS_TOKEN for flexibility.
    const token = process.env.ACCESS_TOKEN || process.env.VITE_ACCESS_TOKEN;

    if (!token) {
      console.error("Log failed: No access token found in environment variables.");
      return;
    }

    const response = await axios.post(
      "http://20.207.122.201/evaluation-service/logs",
      {
        stack,
        level,
        package: pkg,
        message,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    if (response.data && response.data.logID) {
      console.info(`[Logger Success] logID: ${response.data.logID}`);
    }
  } catch (error: any) {
    // Catch and handle errors without crashing
    console.error(
      "Log failed: Could not send log to server.",
      error.response?.data || error.message
    );
  }
};
