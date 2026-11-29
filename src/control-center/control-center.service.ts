import { Injectable, Optional } from "@nestjs/common";
import { KernelService } from "../kernel/kernel.service";

@Injectable()
export class ControlCenterService {
  constructor(
    @Optional() private readonly kernelService?: KernelService,
  ) {}

  getStatus() {
    const provider = (process.env.KVR_LLM_PROVIDER ?? "").trim() || "unconfigured";

    return {
      system: {
        name: "KVR-Core",
        status: "running",
        workspace: process.cwd(),
      },

      runtime: {
        loop: "active",
        planner: "ready",
        executor: "ready",
        llmProvider: provider,
      },

      kernel: this.kernelService ? this.kernelService.getSnapshot() : {
        kernel: "KVR-Core",
        status: "standalone",
        workspace: process.cwd(),
        llmProvider: provider,
      },

      projects: [
        {
          id: "kvrat",
          name: "KVRAT.ai",
          path: process.cwd(),
          status: "active",
        },
      ],

      agents: [
        { name: "ArchitectAgent", status: "ready" },
        { name: "BackendAgent", status: "ready" },
        { name: "FrontendAgent", status: "ready" },
        { name: "DatabaseAgent", status: "ready" },
        { name: "DevopsAgent", status: "ready" },
        { name: "AiAgent", status: "ready" },
      ],
    };
  }
}
