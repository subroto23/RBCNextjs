"use client";
import ErrorView from "@/Components/ui/ErrorView";

export default function Error({ error, reset }) {
  return <ErrorView error={error} reset={reset} />;
}
