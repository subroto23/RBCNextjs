"use client";
import { AuthContext } from "@/Components/AuthProvider/AuthProvider";
import { useGetSingleUserQuery } from "@/redux/services/authUser/authUserSlice";
import { useGetAllCadaForAdminQuery } from "@/redux/services/monthcada/monthcadaSlice";
import React from "react";
const UseSingleUserCada = () => {
  const { data, isLoading } = useGetAllCadaForAdminQuery();
  const { user, loading } = React.useContext(AuthContext);
  const { data: userDb, isLoading: loader } = useGetSingleUserQuery();
  if (isLoading || loading || loader) {
    return;
  }
  const userCada = data?.filter((item) => item?.email === user?.email);
  return userCada?.[0]?.monthCount;
};

export default UseSingleUserCada;
