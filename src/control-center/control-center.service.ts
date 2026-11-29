import { Injectable } from "@nestjs/common";

@Injectable()
export class ControlCenterService {
  getStatus() {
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
        llmProvider: (process.env.KVR_LLM_PROVIDER ?? "").trim() || "unconfigured",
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
