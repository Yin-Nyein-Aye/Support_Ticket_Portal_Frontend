import { Listbox } from "@headlessui/react";
import { IoArrowDownCircleOutline } from "react-icons/io5";

export default function Dropdown({
  label = null,
  options,
  selected,
  setSelected,
}) {
  return (
    <div>
      {label && (
        <label
          htmlFor={label}
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          {label}
        </label>
      )}

      <Listbox value={selected} onChange={setSelected}>
        <div className="relative">
          <Listbox.Button
            id={label}
            className="w-full flex items-center justify-between rounded-full border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
          >
            {selected?.name || "Select option"}
            <IoArrowDownCircleOutline className="h-5 w-5 text-gray-400" />
          </Listbox.Button>

          <Listbox.Options className="absolute mt-1 max-h-20 w-full overflow-y-auto rounded-md border border-gray-200 bg-white shadow-lg z-50">
            {options.map((opt) => (
              <Listbox.Option
                key={opt.id}
                value={opt}
                className="cursor-pointer px-3 py-2 text-sm hover:bg-indigo-50"
              >
                {opt.name}
              </Listbox.Option>
            ))}
          </Listbox.Options>
        </div>
      </Listbox>
    </div>
  );
}
