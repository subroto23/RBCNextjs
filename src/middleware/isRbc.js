"use client";
import { AuthContext } from "@/Components/AuthProvider/AuthProvider";
import LoadingSpenieer from "@/Components/LoadingSpeiner/Loading";
import { useGetSingleUserQuery } from "@/redux/services/authUser/authUserSlice";
import { useRouter } from "next/navigation";
import { useContext, useEffect } from "react";

const isRbc = (WraperComponent) => {
  return function Wraper(props) {
    const router = useRouter();
    const { user, loading } = useContext(AuthContext);
    const { data, isLoading } = useGetSingleUserQuery();
    useEffect(() => {
      if (!loading && !isLoading && !user) {
        router.replace("/login");
      }
    }, [user, loading, router, isLoading]);

    //LOdaing
    if (loading || isLoading) {
      return <LoadingSpenieer />;
    }
    if (
      (!loading && !isLoading && user?.email && data.role === "rbc") ||
      data?.role === "admin" ||
      data?.role === "moderator"
    ) {
      return user ? <WraperComponent {...props} /> : null;
    }
  };
};

export default isRbc;
