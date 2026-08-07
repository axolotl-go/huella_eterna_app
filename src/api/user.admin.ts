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

export interface Create {
  name: string;
  email: string;
  phone: string;
  address: string;
  role: string;
  password_hash: string;
}

export interface UsersResponse {
  user: User[];
}

export const GetUsers = async () => Fetcher<UsersResponse>("/api/users");

export const CreateUser = async (data: Create) =>
  Fetcher<Create>("/api/user", {
    method: "POST",
    body: JSON.stringify(data),
  });

export const UpdateProfile = async (ID: number, data: Create) =>
  Fetcher<Create>(`/api/users/edit/${ID}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
