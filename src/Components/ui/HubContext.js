"use client";
import { createContext, useContext } from "react";

/** True when a page is rendered as a tab inside a dashboard hub. */
export const HubContext = createContext(false);
export const useInHub = () => useContext(HubContext);
