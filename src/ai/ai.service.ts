import { Injectable } from "@nestjs/common";

import { HybridBrainService } from "./brain/hybrid/hybrid-brain.service";
import { BrainOrchestratorService } from "./brain/orchestrator/brain-orchestrator.service";
import { IntentEngineService } from "./brain/v2/intent-engine.service";
import { SystemBrainService } from "./brain/system-brain.service";
import { LlmGateway } from "../llm/llm.gateway";

@Injectable()
export class AiService {
  constructor(
    private readonly hybrid: HybridBrainService,
    private readonly orchestrator: BrainOrchestratorService,
    private readonly intent: IntentEngineService,
    private readonly system: SystemBrainService,
    private readonly llm: LlmGateway,
  ) {}

  async process(message: string) {
    const detected = this.intent.detect(message);
    const orchestration = await this.orchestrator.handleMessage(message);
    const blueprint = await this.system.process(message);
    const hybrid = await this.hybrid.process({ idea: message });

    const provider = (process.env.KVR_LLM_PROVIDER ?? "").trim();
    let llm: unknown = null;

    if (!provider || provider === "none" || provider === "off") {
      llm = {
        skipped: true,
        reason: "KVR_LLM_PROVIDER not configured",
      };
    } else {
      try {
        llm = await this.llm.chat(provider, message);
      } catch (e: unknown) {
        llm = {
          provider,
          error: e instanceof Error ? e.message : String(e),
        };
      }
    }

    return {
      ok: true,
      engine: "KVR-Core",
      input: message,
      intent: detected,
      orchestrator: orchestration,
      blueprint,
      hybrid,
      llm,
    };
  }

  async ask(prompt: string) {
    return this.process(prompt);
  }

  async execute(command: string) {
    return this.process(command);
  }
}
