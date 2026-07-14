import { Fetcher } from ".";

export interface User {
  ID: number;
  CreatedAt: string;

  name: string;
  email: string;
  phone: string;
  address: string;
  role: string;
}

export interface UsersResponse {
  user: User[];
}

export const GetUsers = async () => Fetcher<UsersResponse>("/api/users");
