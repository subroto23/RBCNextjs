"use client";
import ErrorView from "@/Components/ui/ErrorView";

export default function DashboardError({ error, reset }) {
  return <ErrorView error={error} reset={reset} homeHref="/dashboard" />;
}
