"use client";
import withRole, { ROLE_GROUPS } from "./withRole";

const isNotOnlyUser = withRole(ROLE_GROUPS.contributors);

export default isNotOnlyUser;
