// Auto-generated from configs/ndtintel.yaml — do not edit
// Regenerate with: python3 factory.py create --vertical ndtintel

import type { BaseListing } from "./base-listing";

export interface NdtintelListing extends BaseListing {
  methods_offered?: Array<"Ultrasonic Testing (UT)" | "Radiographic Testing (RT)" | "Magnetic Particle (MT)" | "Liquid Penetrant (PT)" | "Eddy Current (ET)" | "Visual Testing (VT)" | "Phased Array UT" | "Time-of-Flight Diffraction">;
  industries_served?: Array<"Oil & Gas" | "Aerospace" | "Power Generation" | "Manufacturing" | "Infrastructure (Bridges/Pipelines)" | "Marine/Offshore" | "Petrochemical" | "Mining">;
  asnt_level_iii?: boolean;
  iso_9712_certified?: boolean;
  years_in_business?: number;
  service_radius_miles?: number;
  emergency_response?: boolean;
  quality_certifications?: Array<"ISO 9001" | "NADCAP" | "ASME Section V" | "API QR" | "PED Certified" | "None Listed">;
  employee_count?: "1-10" | "11-50" | "51-200" | "201-500" | "500+" | "Not disclosed";
  equipment_capabilities?: Array<"Phased Array UT" | "TOFD (Time-of-Flight Diffraction)" | "Digital Radiography" | "Computed Radiography" | "Borescope/RVI" | "Drone Inspection" | "Robotic Crawlers" | "None Listed">;
}
