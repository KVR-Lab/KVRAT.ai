import { Module } from "@nestjs/common";
import { ControlPlaneController } from "./control-plane.controller";
import { ControlPlaneService } from "./control-plane.service";
import { BrainModule } from "../brain/brain.module";
import { PlannerModule } from "../planner/planner.module";
import { ExecutorModule } from "../executor/executor.module";

@Module({
  imports: [
    BrainModule,
    PlannerModule,
    ExecutorModule,
  ],
  controllers: [
    ControlPlaneController,
  ],
  providers: [
    ControlPlaneService,
  ],
  exports: [
    ControlPlaneService,
  ],
})
export class ControlPlaneModule {}
