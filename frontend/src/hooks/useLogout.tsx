// src/hooks/useLogout.ts
import { useRouter } from "next/navigation";

const useLogout = (onLoggedOut?: () => void) => {
  const router = useRouter();

  const logout = () => {
    localStorage.removeItem("userTokenSkyezSumit");
    if (onLoggedOut) onLoggedOut(); // call callback to update state
    router.push("/login"); // navigate without full refresh
  };

  return logout;
};

export default useLogout;
