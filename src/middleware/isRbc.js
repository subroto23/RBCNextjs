"use client";
import withRole, { ROLE_GROUPS } from "./withRole";

const isRbc = withRole(ROLE_GROUPS.members);

export default isRbc;
