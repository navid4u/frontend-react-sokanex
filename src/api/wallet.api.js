import api from "./client";

const walletApi = {
  get: () => api.get("/api/wallet/"),
  transactions: (params) => api.get("/api/wallet/transactions/", { params }),
};

export default walletApi;
