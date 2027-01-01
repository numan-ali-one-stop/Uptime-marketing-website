import type { ServiceGuide } from "@/types/service-guide";

import { mobileAppDevelopmentGuide } from "./mobile-app-development";

/** Long-form guides keyed by sub-service slug. */
const serviceGuides: Record<string, ServiceGuide> = {
  "mobile-app-development": mobileAppDevelopmentGuide,
};

export function getServiceGuide(serviceSlug: string): ServiceGuide | undefined {
  return serviceGuides[serviceSlug];
}
