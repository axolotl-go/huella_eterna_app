import { Fetcher } from ".";

export interface Service {
  id: number;
  name?: string;
  description?: string;
  price?: number;
}

export interface EditService {
  name?: string;
  description?: string;
  price?: number;
}

export const GetServices = () => Fetcher<Service[]>("/api/services");

export const EditServices = (ID: number, data: EditService) =>
  Fetcher<Service>(`/api/service/${ID}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
