import { stringify } from "querystring";
import { Fetcher } from ".";

export interface Order {
  data: {
    user_name: string;
    email: string;
    phone: string;
    address: string;

    pet_name: string;
    species: string;
    breed: string;
    weight: number;
    color: string;
    death_date: string | null;
    sex: string;
    age: number;
    observation: string;

    pickup_required: boolean;
    pickup_address: string;

    service_id: number;
    service_name: string;

    folio: string;
    active: boolean;
    price: number;
    status: string;
  };
}

export interface Orders {
  id: string;
  pet_name: string;
  service_name: string;
  folio: string;
  status: string;
  date: string;
  price: number;
}

export interface OrderProfile {
  folio: string;
  pet_name: string;
  species: string;
  death_date: string | null;
  creation_date: string;

  status: string;
  service_name: string;
  price: number;
  pickup_required: boolean;
}

export interface OrderUserResponse {
  creation_date: string;
  address: string;
  email: string;
  name: string;
  phone: string;
  role: string;

  orders: OrderProfile[];
}

interface Pet {
  name: string;
  species: string;
  breed: string;
  sex: string;
  age: number | null;
  weight: number;
  color: string;
  death_date: string;
  observation: string;
}

export interface OrderSend {
  Pet: Pet;
  service_type_id: number;
  pickup_required: boolean;
}

export const ViewOrder = async () => await Fetcher<Orders>("/api/orders");

export const FolioOrder = async (folio: string) =>
  await Fetcher<Order>(`/api/order/${folio}`);

export const ViewProfile = async (id: number) =>
  await Fetcher<OrderUserResponse>(`/api/users/${id}/orders`);

export const MeOrders = async () =>
  await Fetcher<OrderUserResponse>("/api/me/orders");

export const CreateOrder = async (data: OrderSend) =>
  Fetcher("/api/order", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

export const EditOrder = async (
  folio: string,
  { status }: { status: string },
) =>
  Fetcher(`/api/orders/${folio}`, {
    method: "PUT",
    body: JSON.stringify({ status }),
  });
