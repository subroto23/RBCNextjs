"use client";
import { useContext } from "react";
import { AuthContext } from "@/Components/AuthProvider/AuthProvider";
import { useGetSingleUserQuery } from "@/redux/services/authUser/authUserSlice";
import { useGetuserRbcCadaQuery } from "@/redux/services/monthcada/monthcadaSlice";

/**
 * Unpaid months of the signed-in club member (undefined for other roles).
 * Reads only the member's own record — never the list of everyone's dues.
 */
const UseSingleUserCada = () => {
  const { user } = useContext(AuthContext);
  const { data: account } = useGetSingleUserQuery(undefined, { skip: !user });
  const isMember = account?.role === "rbc";
  const { data } = useGetuserRbcCadaQuery(undefined, { skip: !isMember });
  if (!isMember || typeof data?.monthCount !== "number") return undefined;
  return data.monthCount;
};

export default UseSingleUserCada;
