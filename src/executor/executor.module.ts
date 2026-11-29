import { Module } from "@nestjs/common";
import { ExecutorService } from "./executor.service";
import { ExecutorController } from "./executor.controller";
import { BuildModule } from "../build/build.module";
import { OrchestratorModule } from "../orchestrator/orchestrator.module";

@Module({
  imports: [BuildModule, OrchestratorModule],
  controllers: [ExecutorController],
  providers: [ExecutorService],
  exports: [ExecutorService],
})
export class ExecutorModule {}
