import { Dispatch, SetStateAction } from "react";
import { FormData } from "../page";

interface Props {
  form: FormData;
  setForm: Dispatch<SetStateAction<FormData>>;
}

const Two = ({ form, setForm }: Props) => {
  const updatePet = (
    field: keyof FormData["pet"],
    value: string | number | null,
  ) => {
    setForm((prev) => ({
      ...prev,
      pet: {
        ...prev.pet,
        [field]: value,
      },
    }));
  };

  return (
    <form className="space-y-6 p-8 bg-gradient-to-b from-green-50 to-emerald-50 rounded-lg shadow-lg border border-green-200">
      <div className="space-y-2">
        <label className="block text-sm font-semibold text-green-900">
          Nombre de la Mascota
        </label>
        <input
          type="text"
          value={form.pet.name}
          onChange={(e) => updatePet("name", e.target.value)}
          placeholder="Ej. Max"
          className="w-full px-4 py-2 border border-green-300 rounded-md bg-white text-green-900 focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-green-900">
            Especie
          </label>
          <select
            value={form.pet.species}
            onChange={(e) => updatePet("species", e.target.value)}
            className="w-full px-4 py-2 border border-green-300 rounded-md bg-white text-green-900 focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="">Selecciona una especie</option>
            <option value="Perro">Perro</option>
            <option value="Gato">Gato</option>
            <option value="Ave">Ave</option>
            <option value="Conejo">Conejo</option>
            <option value="Hámster">Hámster</option>
            <option value="Reptil">Reptil</option>
            <option value="Otro">Otro</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-semibold text-green-900">
            Raza
          </label>
          <input
            type="text"
            value={form.pet.breed}
            onChange={(e) => updatePet("breed", e.target.value)}
            placeholder="Ej. Labrador"
            className="w-full px-4 py-2 border border-green-300 rounded-md bg-white text-green-900 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-green-900">
            Sexo
          </label>
          <select
            value={form.pet.sex}
            onChange={(e) => updatePet("sex", e.target.value)}
            className="w-full px-4 py-2 border border-green-300 rounded-md bg-white text-green-900 focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="">Selecciona</option>
            <option value="macho">Macho</option>
            <option value="hembra">Hembra</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-semibold text-green-900">
            Edad
          </label>
          <input
            type="number"
            min={0}
            value={form.pet.age ?? ""}
            onChange={(e) =>
              updatePet(
                "age",
                e.target.value === "" ? null : Number(e.target.value),
              )
            }
            placeholder="Años"
            className="w-full px-4 py-2 border border-green-300 rounded-md bg-white text-green-900 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-green-900">
            Peso
          </label>
          <input
            type="number"
            step="0.1"
            min={0}
            value={form.pet.weight ?? ""}
            onChange={(e) =>
              updatePet(
                "weight",
                e.target.value === "" ? null : Number(e.target.value),
              )
            }
            placeholder="Kg"
            className="w-full px-4 py-2 border border-green-300 rounded-md bg-white text-green-900 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-semibold text-green-900">
            Color
          </label>
          <input
            type="text"
            value={form.pet.color}
            onChange={(e) => updatePet("color", e.target.value)}
            placeholder="Ej. Café, Blanco, Negro"
            className="w-full px-4 py-2 border border-green-300 rounded-md bg-white text-green-900 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-semibold text-green-900">
          Fecha de Fallecimiento
        </label>
        <input
          type="date"
          value={form.pet.death_date}
          onChange={(e) => updatePet("death_date", e.target.value)}
          className="w-full px-4 py-2 border border-green-300 rounded-md bg-white text-green-900 focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-semibold text-green-900">
          Observaciones
        </label>
        <textarea
          rows={4}
          value={form.pet.observation}
          onChange={(e) => updatePet("observation", e.target.value)}
          placeholder="Describe alguna característica o información adicional..."
          className="w-full px-4 py-2 border border-green-300 rounded-md bg-white text-green-900 focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
        />
      </div>
    </form>
  );
};

export default Two;
