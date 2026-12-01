"use client";
import withRole from "./withRole";

const isModerator = withRole(["moderator"]);

export default isModerator;
