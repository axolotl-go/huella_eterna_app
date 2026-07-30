import { User } from "@/env";
import { Fetcher } from ".";

// interface Data {
//   [key: string]: string | number | boolean;
// }

export const Login = (data: { email: string; password: string }) =>
  Fetcher<User>("/api/login", {
    method: "POST",
    body: JSON.stringify(data),
  });

export const SignUp = (data: {
  name: string;
  email: string;
  password_hash: string;
  phone: string;
  address: string;
}) =>
  Fetcher("/api/user", {
    method: "POST",
    body: JSON.stringify(data),
  });

export const GetDataForm = () => Fetcher("/api/form_register");

export const Logout = () =>
  Fetcher("/api/logout", {
    method: "POST",
  });

export const EditUser = (data: {
  name: string;
  phone: string;
  address: string;
}) =>
  Fetcher("/api/user", {
    method: "PUT",
    body: JSON.stringify(data),
  });
