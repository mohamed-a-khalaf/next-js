import Link from "next/link";
import Fiteer from "@/components/dishes/Fiteer";
import GrilledFish from "@/components/dishes/GrilledFish";
import Hawawshi from "@/components/dishes/Hawawshi";
import Koshary from "@/components/dishes/Koshary";
import LiverSandwich from "@/components/dishes/LiverSandwich";
import Molokhia from "@/components/dishes/Molokhia";
import OmAli from "@/components/dishes/OmAli";
import Sobia from "@/components/dishes/Sobia";

export const metadata = {
  title: "Menu · Alex Eats",
  description:
    "Today's Alex Eats menu: koshary, fiteer, hawawshi, grilled fish and more from Alexandria kitchens. Prices in EGP.",
};

const categories = [
  { value: "all", label: "All" },
  { value: "Main", label: "Main dishes" },
  { value: "Sandwich", label: "Sandwiches" },
  { value: "Bakery", label: "Bakery" },
  { value: "Dessert", label: "Desserts" },
  { value: "Drink", label: "Drinks" },
];

const areas = [
  { value: "raml-station", label: "Raml Station", fee: 20, minutes: 25 },
  { value: "smouha", label: "Smouha", fee: 25, minutes: 30 },
  { value: "sidi-gaber", label: "Sidi Gaber", fee: 25, minutes: 30 },
  { value: "stanley", label: "Stanley", fee: 30, minutes: 35 },
  { value: "gleem", label: "Gleem", fee: 30, minutes: 35 },
  { value: "miami", label: "Miami", fee: 35, minutes: 40 },
  { value: "montaza", label: "Montaza", fee: 45, minutes: 50 },
  { value: "agami", label: "Agami", fee: 50, minutes: 60 },
];

export default function MenuPage() {
  return (
    <main
      id="main"
      tabIndex={-1}
      className="mx-auto w-full max-w-6xl px-4 py-8 md:px-8 md:py-12 focus:outline-none"
    >
      <header className="mb-8 max-w-3xl">
        <h1 className="font-display text-3xl font-bold text-balance text-heading md:text-4xl">
          <i
            className="fa-solid fa-bowl-food me-2 text-brand-sun"
            aria-hidden="true"
          ></i>
          Today's menu
        </h1>
        <p className="mt-3 text-lg text-subtle">
          Eight dishes from three Alexandria kitchens. The menu changes every
          morning at 8 AM, so what you see is what is cooking today.
        </p>
      </header>

      <search aria-label="Filter the menu" className="mb-8 block">
        <form
          id="menu-filters"
          action="/menu"
          method="get"
          className="card grid gap-5 p-4 md:p-6"
        >
          <div className="grid gap-4 md:grid-cols-[1fr_14rem]">
            <div>
              <label htmlFor="menu-search" className="label">
                Search dishes
              </label>
              <div className="relative">
                <i
                  className="fa-solid fa-magnifying-glass pointer-events-none absolute inset-s-3 top-1/2 -translate-y-1/2 text-subtle"
                  aria-hidden="true"
                ></i>
                <input
                  id="menu-search"
                  name="q"
                  type="search"
                  autoComplete="off"
                  placeholder="Try koshary, fish, sweet…"
                  className="field ps-10"
                />
              </div>
            </div>
            <div>
              <label htmlFor="menu-sort" className="label">
                Sort by
              </label>
              <select
                id="menu-sort"
                name="sort"
                defaultValue="recommended"
                className="field"
              >
                <option value="recommended">Recommended</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
                <option value="name">Name A–Z</option>
              </select>
            </div>
          </div>
          <fieldset>
            <legend className="label">Category</legend>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <label key={category.value} className="cursor-pointer">
                  <input
                    type="radio"
                    name="category"
                    value={category.value}
                    defaultChecked={category.value === "all"}
                    className="peer sr-only"
                  />
                  <span className="chip border-2 border-transparent peer-checked:bg-brand-navy peer-checked:text-white peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-focus dark:peer-checked:bg-sky dark:peer-checked:text-night">
                    {category.label}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="flex flex-wrap items-center gap-3">
            <button type="submit" className="btn btn-navy">
              <i className="fa-solid fa-filter" aria-hidden="true"></i> Apply
              filters
            </button>
            <button
              type="reset"
              id="menu-clear-filters"
              className="btn btn-ghost"
            >
              Clear
            </button>
          </div>
        </form>
      </search>

      <div className="grid gap-8 lg:grid-cols-[1fr_20rem] lg:items-start">
        <section aria-labelledby="results-title">
          <h2 id="results-title" className="sr-only">
            Dishes
          </h2>
          <output
            id="menu-status"
            aria-live="polite"
            className="mb-4 block font-bold text-subtle"
          >
            8 dishes
          </output>

          <ul
            id="menu-list"
            className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
          >
            <Koshary />
            <Fiteer />
            <LiverSandwich />
            <Sobia />
            <OmAli />
            <GrilledFish />
            <Hawawshi />
            <Molokhia />
          </ul>
        </section>

        <aside
          id="cart-panel"
          aria-labelledby="cart-title"
          className="card p-5 lg:sticky lg:top-24"
        >
          <h2
            id="cart-title"
            className="font-display text-xl font-bold text-heading"
          >
            <i
              className="fa-solid fa-cart-shopping me-2 text-brand-sun"
              aria-hidden="true"
            ></i>
            Your cart
          </h2>
          <ul
            id="cart-list"
            className="mt-4 divide-y divide-line dark:divide-white/15"
          >
            <li id="cart-empty" className="py-3 text-subtle">
              Your cart is empty. Tap “Add to cart” on a dish to start.
            </li>
          </ul>
          <output id="cart-status" className="sr-only"></output>
          <div className="mt-4">
            <label htmlFor="area" className="label">
              Delivery area
            </label>
            <select
              id="area"
              name="area"
              defaultValue="smouha"
              className="field"
            >
              {areas.map((area) => (
                <option
                  key={area.value}
                  value={area.value}
                  data-fee={area.fee}
                  data-minutes={area.minutes}
                >
                  {area.label} · {area.fee} EGP
                </option>
              ))}
            </select>
            <p className="hint">The delivery fee changes with your area.</p>
          </div>
          <dl
            id="cart-summary"
            className="mt-4 grid grid-cols-[1fr_auto] gap-x-4 gap-y-2"
          >
            <dt className="text-subtle">Subtotal</dt>
            <dd className="price text-end">0 EGP</dd>
            <dt className="text-subtle">Delivery</dt>
            <dd className="price text-end">0 EGP</dd>
            <dt className="mt-2 border-t border-line pt-3 text-lg font-bold dark:border-white/15">
              Total
            </dt>
            <dd className="price mt-2 border-t border-line pt-3 text-end text-xl dark:border-white/15">
              0 EGP
            </dd>
          </dl>
          <p className="hint">Free delivery on orders over 400 EGP.</p>
          <div className="mt-5 flex flex-col gap-3">
            <Link href="/order" className="btn btn-primary">
              Go to checkout{" "}
              <i
                className="fa-solid fa-arrow-right rtl:rotate-180"
                aria-hidden="true"
              ></i>
            </Link>
            <Link href="/cart" className="btn btn-ghost">
              View full cart
            </Link>
          </div>
        </aside>
      </div>
    </main>
  );
}
