"use client";
import withRole, { ROLE_GROUPS } from "./withRole";

const isAdminOrModerator = withRole(ROLE_GROUPS.adminOrModerator);

export default isAdminOrModerator;
