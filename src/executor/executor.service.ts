import { Injectable, Optional } from "@nestjs/common";
import { BuildService } from "../build/build.service";
import { OrchestratorService } from "../orchestrator/orchestrator.service";
import { Task } from "../contracts/task.contract";

@Injectable()
export class ExecutorService {
  constructor(
    private readonly build: BuildService,
    @Optional() private readonly orchestrator?: OrchestratorService,
  ) {}

  status() {
    return {
      service: "executor",
      ready: true,
      orchestratorConnected: Boolean(this.orchestrator),
    };
  }

  async execute(plan: any) {
    if (!plan) {
      return null;
    }

    const results: any[] = [];

    if (Array.isArray(plan.steps)) {
      for (const step of plan.steps) {
        switch (step.action) {
          case "write": {
            const writtenPath = step.file
              ? await this.build.write(step.file, step.content ?? "")
              : null;

            results.push({
              step: step.action,
              status: "done",
              path: writtenPath,
            });
            break;
          }

          case "analyze": {
            results.push({
              step: step.action,
              status: "done",
            });
            break;
          }

          case "execute": {
            const candidateTask: Task | undefined =
              step.task ??
              (step.type
                ? {
                    id: step.id ?? `${plan.id ?? "plan"}-${results.length + 1}`,
                    type: step.type,
                    payload: step.payload ?? plan.command ?? null,
                  }
                : undefined);

            if (candidateTask && this.orchestrator) {
              const dispatchResult = await this.orchestrator.dispatch(candidateTask);
              results.push({
                step: step.action,
                status: dispatchResult?.status === "no-agent" ? "unhandled" : "done",
                dispatch: dispatchResult,
              });
            } else {
              results.push({
                step: step.action,
                status: "done",
              });
            }
            break;
          }

          default:
            results.push({
              step: step.action,
              status: "skipped",
            });
        }
      }
    }

    return {
      success: true,
      executed: results.length,
      results,
    };
  }
}
