type User = {
  id: number;
  name: string;
  email: string;
  phone: string;
  address: string;
  role: "user" | "admin";
};

export interface FormData {
  token: string;
  owner: {
    fullName: string;
    phone: string;
    email: string;
    address: string;
  };
  pet: {
    name: string;
    species: string;
    breed: string;
    sex: string;
    age: number | null;
    weight: number;
    color: string;
    diet: string;
    observation: string;
  };
  service: {
    serviceId: number | null;

    // No form only front
    name: string;
    price: number | null;
    description: string;
  };
}
