import { getAdjustedShapeName, IScaleQuality } from "./common";

export function getFretboardLabel(shape: string, quality: IScaleQuality): string {
  return `${getAdjustedShapeName(shape, quality)} ${quality} Shape`; 
}