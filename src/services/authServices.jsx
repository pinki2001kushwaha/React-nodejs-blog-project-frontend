import apiClient from "./apiServices";

const authServices = {
  login: async (payload) => {
    try {
      const res = await apiClient.post("/auth/login", payload);
      console.log("Login API Response:", res);

      if (res?.error) {
        throw new Error(res.error); // agar interceptor se error aaya
      }

      const status = res?.responseStatusList?.statusList?.[0];
      const statusDesc = status?.statusDesc || "Something went wrong";
      const statusType = status?.statusType;
      const token = res?.data?.token;
      const user = res?.data?.user;

      // Agar backend ne ERROR bheja
      if (statusType === "ERROR" || !token) {
        throw new Error(statusDesc); // ✅ Yaha se "Invalid credentials" milega
      }

      return {
        token,
        user,
        message: statusDesc,
      };
    } catch (error) {
      // ✅ Yaha error.message ko preserve karo
      throw new Error(error.message || "Login failed");
    }
  },

  logout: async () => {
    try {
      const res = await apiClient.post("/auth/logout");
      const statusDesc = res?.responseStatusList?.statusList?.[0]?.statusDesc;
      return { message: statusDesc || "Logout successful" };
    } catch (error) {
      throw new Error(error.error || "Logout failed");
    }
  },
};

export default authServices;
