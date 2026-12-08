import { assertRequiredEnv } from "@/lib/env";

export function registerNode(): void {
  try {
    assertRequiredEnv();
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    process.exit(1);
  }
}
