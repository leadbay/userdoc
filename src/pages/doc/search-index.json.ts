import { searchIndex } from "@/lib/docs/routes";

export const prerender = true;

export const GET = () => searchIndex("en");
