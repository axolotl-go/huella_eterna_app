import { Dispatch, SetStateAction } from "react";
import { FormData } from "../page";

interface Props {
  form: FormData;
  setForm: Dispatch<SetStateAction<FormData>>;
}

const One = ({ form, setForm }: Props) => {
  const handleChange =
    (field: keyof FormData["owner"]) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({
        ...prev,
        owner: {
          ...prev.owner,
          [field]: e.target.value,
        },
      }));
    };

  return (
    <form className="space-y-6 p-8 bg-gradient-to-b from-green-50 to-emerald-50 rounded-lg shadow-lg border border-green-200">
      <div className="space-y-2">
        <label className="block text-sm font-semibold text-green-900">
          Dueño del Legado
        </label>
        <input
          type="text"
          value={form.owner.fullName}
          onChange={handleChange("fullName")}
          placeholder="Nombre completo"
          className="w-full px-4 py-2 border border-green-300 rounded-md bg-white text-green-900 focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-semibold text-green-900">
          Teléfono
        </label>
        <input
          type="tel"
          value={form.owner.phone}
          onChange={handleChange("phone")}
          maxLength={15}
          placeholder="+52 (871) 000-0000"
          className="w-full px-4 py-2 border border-green-300 rounded-md bg-white text-green-900 focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-semibold text-green-900">
          Email
        </label>
        <input
          type="email"
          value={form.owner.email}
          onChange={handleChange("email")}
          placeholder="tu@email.com"
          className="w-full px-4 py-2 border border-green-300 rounded-md bg-white text-green-900 focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-semibold text-green-900">
          Dirección
        </label>
        <input
          type="text"
          value={form.owner.address}
          onChange={handleChange("address")}
          placeholder="Calle, número, ciudad"
          className="w-full px-4 py-2 border border-green-300 rounded-md bg-white text-green-900 focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>
    </form>
  );
};

export default One;
