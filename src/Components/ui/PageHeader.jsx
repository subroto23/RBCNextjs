"use client";
import Link from "next/link";
import Icon from "@/Components/Icon/Icon";
import { useInHub } from "./HubContext";

const PageHeader = ({ title, subtitle, backHref: back, actions }) => {
  // Inside a hub the tabs already offer the way back.
  const backHref = useInHub() ? null : back;
  return (
  <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
    <div className="min-w-0">
      {backHref && (
        <Link href={backHref} className="mb-3 inline-flex items-center gap-1 text-sm font-medium text-muted hover:text-rbc-brand">
          <Icon name="arrowLeft" size={16} /> ফিরে যান
        </Link>
      )}
      <h1 className="page-title">{title}</h1>
      {subtitle && <p className="mt-3 text-sm text-muted">{subtitle}</p>}
    </div>
    {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
  </div>
);
};

export default PageHeader;
