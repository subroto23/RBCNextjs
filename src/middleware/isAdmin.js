"use client";
import withRole, { ROLE_GROUPS } from "./withRole";

const isAdmin = withRole(ROLE_GROUPS.admin);

export default isAdmin;
