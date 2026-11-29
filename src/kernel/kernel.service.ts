import { Injectable } from "@nestjs/common";
import { KernelRegistry } from "./kernel.registry";

@Injectable()
export class KernelService {
  constructor(private readonly registry: KernelRegistry) {}

  getSnapshot() {
    const provider = (process.env.KVR_LLM_PROVIDER ?? "").trim() || "unconfigured";

    return {
      kernel: "KVR-Core",
      status: "online",
      workspace: process.cwd(),
      llmProvider: provider,
      entriesCount: this.registry.list().length,
      entries: this.registry.list(),
      timestamp: new Date().toISOString(),
    };
  }
}
