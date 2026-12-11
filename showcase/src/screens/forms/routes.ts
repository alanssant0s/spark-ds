import type { RouteMap } from "@/routes/types";

export const routes: RouteMap = {
  "form-elements": { load: () => import("./ElementsScreen") },
  "form-validation": { load: () => import("./ValidationScreen") },
  "form-select": { load: () => import("./SelectScreen") },
  "form-pickers": { load: () => import("./PickersScreen") },
  "form-wizard": { load: () => import("./WizardScreen") },
  "form-fileuploads": { load: () => import("./FileUploadsScreen") },
  "form-text-editors": { load: () => import("./TextEditorsScreen") },
  "form-range-slider": { load: () => import("./RangeSliderScreen") },
  "form-cropper": { load: () => import("./CropperScreen") },
  "form-layout": { load: () => import("./LayoutScreen") },
  "form-other-plugin": { load: () => import("./OtherPluginScreen") },
};
