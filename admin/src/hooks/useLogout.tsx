// src/hooks/useLogout.ts
import { useRouter } from "next/navigation";

const useLogout = () => {
  const router = useRouter();

  const logout = async () => {
    try {
      localStorage.removeItem("adminTokenSkyez");
      localStorage.removeItem("adminProfileSkyez");
      router.push("/login");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return logout;
};

export default useLogout;
