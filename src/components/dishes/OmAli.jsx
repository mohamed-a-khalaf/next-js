import Image from "next/image";
import Link from "next/link";

export default function OmAli() {
  return (
    <li
      className="@container group"
      data-id="5"
      data-category="Dessert"
      data-kitchen="fiteer-miami"
      data-price="55"
      data-available="false"
    >
      <article className="card flex h-full flex-col overflow-hidden transition duration-200 @md:flex-row group-hover:-translate-y-1 group-hover:shadow-lg motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 opacity-75">
        <Image
          src="/images/dishes/omali.svg"
          alt="A bowl of Om Ali with golden top and nuts"
          width={800}
          height={600}
          className="aspect-4/3 w-full object-cover @md:aspect-auto @md:w-2/5 grayscale"
        />
        <div className="flex flex-1 flex-col gap-2 p-4">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display text-lg font-bold text-heading">
              Om Ali
            </h3>
            <button
              type="button"
              data-action="favourite"
              data-id="5"
              aria-pressed="false"
              className="grid size-11 shrink-0 place-items-center rounded-full text-brand-red hover:bg-brand-red/10 dark:text-red-300"
            >
              <i className="fa-regular fa-heart" aria-hidden="true"></i>
              <span className="sr-only">Save Om Ali to favourites</span>
            </button>
          </div>
          <p className="chip w-fit">
            <i className="fa-regular fa-clock" aria-hidden="true"></i> Sold out
            today
          </p>
          <p className="text-sm text-subtle">
            Puff pastry, milk, nuts and raisins baked until golden.
          </p>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
            <span className="chip">Dessert</span>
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
              <span className="sr-only">Price: </span>55 EGP
            </p>
            <button
              type="button"
              className="btn btn-primary"
              data-action="add-to-cart"
              data-id="5"
              disabled
            >
              Sold out
            </button>
          </div>
        </div>
      </article>
    </li>
  );
}
