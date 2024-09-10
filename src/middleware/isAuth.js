"use client";
import { AuthContext } from "@/Components/AuthProvider/AuthProvider";
import LoadingSpenieer from "@/Components/LoadingSpeiner/Loading";
import { useRouter } from "next/navigation";
import { useContext, useEffect } from "react";

const isAuth = (WraperComponent) => {
  return function Wraper(props) {
    const router = useRouter();
    const { user, loading } = useContext(AuthContext);
    useEffect(() => {
      if (!loading && !user) {
        router.replace("/login");
      }
    }, [user, loading, router]);

    //LOdaing
    if (loading) {
      return <LoadingSpenieer />;
    }
    return user ? <WraperComponent {...props} /> : null;
  };
};

export default isAuth;
