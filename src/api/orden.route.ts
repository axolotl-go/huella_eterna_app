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

interface Orders {
  id: string;
  pet_name: string;
  service_name: string;
  folio: string;
  status: string;
  date: string;
}

export const ViewOrder = async () => await Fetcher<Orders>("/api/orders");

export const FolioOrder = async (folio: string) =>
  await Fetcher<Order>(`/api/orders/${folio}`);
