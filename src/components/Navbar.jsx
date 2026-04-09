import { useState } from "react";
import { icons } from "../data/icons";
import RightIcons from "./RightIcons";
import JiraIcon from "./JiraIcon";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <section className="w-full border-b border-neutral-600 px-3 py-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            className="md:hidden text-white text-xl"
            onClick={() => setOpen(!open)}
          >
            ☰
          </button>

          <div className="hidden md:flex gap-3">
            {icons.map((item) => {
              const Icon = item.component;
              if (!Icon) return null;

              return (
                <button key={item.id} className="cursor-pointer">
                  <Icon />
                </button>
              );
            })}
          </div>

          <h2 className="text-md font-bold text-white flex items-center gap-2">
            <JiraIcon className="w-6 h-6" />
            Jira
          </h2>
        </div>

        <input
          type="text"
          placeholder="Search"
          className="hidden md:block bg-neutral-700 text-stone-300  px-7 py-1 border border-neutral-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-100"
        />

        <div className="hidden md:flex items-center gap-3">
          <button className="bg-blue-400 px-3 py-1 text-black font-semibold text-sm h-[36px]">
            + Create
          </button>

          <button className="bg-stone-800 flex gap-2 items-center text-fuchsia-400 rounded-md px-4 py-1 border border-fuchsia-400 h-[36px] hover:bg-fuchsia-400 hover:text-black transition">
            Premium
          </button>

          <RightIcons />
        </div>
      </div>

      {open && (
        <div className="md:hidden mt-3 flex flex-col gap-3 bg-neutral-900 p-3 rounded-lg">
          <div className="flex gap-3 flex-wrap">
            {icons.map((item) => {
              const Icon = item.component;
              if (!Icon) return null;

              return (
                <button key={item.id}>
                  <Icon />
                </button>
              );
            })}
          </div>

          <input
            type="text"
            placeholder="Search"
            className="bg-neutral-600 text-stone-300 rounded-md px-3 py-1"
          />

          <button className="bg-blue-400 px-3 py-1 text-black font-semibold">
            + Create
          </button>

          <button className="bg-stone-800 text-fuchsia-400 rounded-md px-3 py-1 border border-fuchsia-400">
            Premium trial
          </button>

          <RightIcons />
        </div>
      )}
    </section>
  );
};

export default Navbar;
