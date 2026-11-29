import { Injectable } from "@nestjs/common";
import { Task } from "../contracts/task.contract";

export interface PlanStep {
  id: string;
  action: "analyze" | "write" | "execute";
  status: "pending" | "done" | "skipped";
  type?: string;
  payload?: unknown;
  task?: Task;
  file?: string;
  content?: string;
}

export interface ExecutionPlan {
  id: string;
  command: unknown;
  status: "pending" | "completed" | "failed";
  currentStep: number;
  steps: PlanStep[];
  createdAt: Date;
}

@Injectable()
export class PlannerService {
  private readonly queue: ExecutionPlan[] = [];

  async next(): Promise<ExecutionPlan | null> {
    if (this.queue.length === 0) {
      return null;
    }

    return this.queue.shift() ?? null;
  }

  plan(command: unknown): ExecutionPlan {
    const executionPlan = this.createPlan(command);
    this.queue.push(executionPlan);
    return executionPlan;
  }

  createPlan(command: unknown): ExecutionPlan {
    const planId = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const isObj = typeof command === "object" && command !== null;
    const raw = isObj ? (command as Record<string, unknown>) : {};

    const taskType =
      typeof raw.type === "string" && raw.type.trim().length > 0
        ? raw.type.trim()
        : typeof raw.taskType === "string" && raw.taskType.trim().length > 0
          ? raw.taskType.trim()
          : "architect";

    const payload = raw.payload !== undefined ? raw.payload : command;
    const task: Task = {
      id: typeof raw.id === "string" && raw.id.length > 0 ? raw.id : `task-${planId}`,
      type: taskType,
      payload,
    };

    const steps: PlanStep[] = [
      {
        id: "analyze",
        action: "analyze",
        status: "pending",
        type: taskType,
        payload,
      },
    ];

    if (typeof raw.file === "string" && raw.file.trim().length > 0) {
      steps.push({
        id: "write",
        action: "write",
        status: "pending",
        file: raw.file.trim(),
        content: typeof raw.content === "string" ? raw.content : "",
      });
    }

    steps.push({
      id: "execute",
      action: "execute",
      status: "pending",
      type: taskType,
      payload,
      task,
    });

    return {
      id: planId,
      command,
      status: "pending",
      currentStep: 0,
      steps,
      createdAt: new Date(),
    };
  }

  clear(): void {
    this.queue.length = 0;
  }

  size(): number {
    return this.queue.length;
  }
}
