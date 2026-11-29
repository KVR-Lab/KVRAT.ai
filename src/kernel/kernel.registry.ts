import { Injectable } from "@nestjs/common";

export interface KernelEntry {
  kind: "agent" | "module" | "service";
  name: string;
  status: "ready" | "active" | "disabled";
  meta?: Record<string, unknown>;
}

@Injectable()
export class KernelRegistry {
  private readonly entries = new Map<string, KernelEntry>();

  register(entry: KernelEntry): void {
    this.entries.set(`${entry.kind}:${entry.name}`, entry);
  }

  get(kind: KernelEntry["kind"], name: string): KernelEntry | undefined {
    return this.entries.get(`${kind}:${name}`);
  }

  list(kind?: KernelEntry["kind"]): KernelEntry[] {
    const all = Array.from(this.entries.values());
    return kind ? all.filter((item) => item.kind === kind) : all;
  }

  clear(): void {
    this.entries.clear();
  }
}
