import data from "@/data/seed.json"; import { Property, Floorplan } from "./types";
export function getProperties(): Property[]{ return (data as any).properties; }
export function getPropertyBySlug(slug:string): Property|undefined{ return (data as any).properties.find((p:any)=>p.slug===slug); }
export function getFloorplansForProperty(slug:string): Floorplan[]{ return (data as any).floorplans.filter((f:any)=>f.propertySlug===slug); }
