import api from "../lib/api";
import { IUser } from "../types/user";
import { AxiosResponse } from "axios";

export const loginService = async (data: {
  email: string;
  password: string;
}): Promise<IUser> => {
  const res: AxiosResponse<IUser> = await api.post("/auth/login", data);
  return res.data;
};

export const registerService = async (data: {
  name: string;
  email: string;
  password: string;
}): Promise<IUser> => {
  const res: AxiosResponse<IUser> = await api.post("/auth/register", data);
  return res.data;
};

export const logoutService = async (): Promise<{ message: string }> => {
  const res: AxiosResponse<{ message: string }> = await api.post("/auth/logout");
  return res.data;
};
