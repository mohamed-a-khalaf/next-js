import Image from "next/image";
import Link from "next/link";

export default function Fiteer() {
  return (
    <li
      className="@container group"
      data-id="2"
      data-category="Bakery"
      data-kitchen="fiteer-miami"
      data-price="90"
      data-available="true"
    >
      <article className="card flex h-full flex-col overflow-hidden transition duration-200 @md:flex-row group-hover:-translate-y-1 group-hover:shadow-lg motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
        <Image
          src="/images/dishes/fiteer.svg"
          alt="A stack of golden flaky fiteer on a white plate"
          width={800}
          height={600}
          className="aspect-4/3 w-full object-cover @md:aspect-auto @md:w-2/5"
        />
        <div className="flex flex-1 flex-col gap-2 p-4">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display text-lg font-bold text-heading">
              Fiteer meshaltet
            </h3>
            <button
              type="button"
              data-action="favourite"
              data-id="2"
              aria-pressed="false"
              className="grid size-11 shrink-0 place-items-center rounded-full text-brand-red hover:bg-brand-red/10 dark:text-red-300"
            >
              <i className="fa-regular fa-heart" aria-hidden="true"></i>
              <span className="sr-only">
                Save Fiteer meshaltet to favourites
              </span>
            </button>
          </div>

          <p className="text-sm text-subtle">
            Flaky layers with honey and cream.
          </p>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
            <span className="chip">Bakery</span>
            <Link
              href="/restaurants/fiteer-miami"
              className="underline underline-offset-4 hover:text-brand-navy dark:hover:text-sky"
            >
              <i className="fa-solid fa-store me-1" aria-hidden="true"></i>
              Fiteer Miami
            </Link>
          </p>
          <div className="mt-auto flex items-center justify-between gap-3 pt-3">
            <p className="price text-lg">
              <span className="sr-only">Price: </span>90 EGP
            </p>
            <button
              type="button"
              className="btn btn-primary"
              data-action="add-to-cart"
              data-id="2"
            >
              <i className="fa-solid fa-cart-plus" aria-hidden="true"></i>
              Add to cart<span className="sr-only">: Fiteer meshaltet</span>
            </button>
          </div>
        </div>
      </article>
    </li>
  );
}
