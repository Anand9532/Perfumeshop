/*import { Link } from 'react-router-dom';

function Banner() {
  return (
    <div className="bg-gradient-to-r from-pink-100 to-pink-300 py-20 px-6 text-center">
      <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-4">Discover Our New Fragrances</h1>
      <p className="text-lg text-gray-600 mb-6">Indulge in luxury with our latest perfume collections</p>
      <Link
        to="/"
        className="bg-pink-600 hover:bg-pink-700 text-white font-semibold py-3 px-6 rounded-full shadow-lg transition"
      >
        Shop Now
      </Link>
    </div>
  );
}

export default Banner;*/


import { Link } from 'react-router-dom';

function Banner() {
  return (
    <section className="relative overflow-hidden bg-[#171511] text-[#f5ead5]">
      <div className="absolute inset-0 bg-gradient-to-r from-black via-[#211b14] to-[#51402a] opacity-95" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 py-20 md:grid-cols-2 md:py-28">
        <div>
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.35em] text-[#d5b77b]">
            The Art of Fragrance
          </p>

          <h1 className="mb-6 text-4xl font-bold leading-tight md:text-6xl">
            Discover Your
            <span className="block font-light italic text-[#d5b77b]">
              Signature Scent
            </span>
          </h1>

          <p className="mb-8 max-w-lg text-base leading-7 text-gray-300 md:text-lg">
            Explore an exclusive collection of fragrances crafted
            to leave a lasting impression.
          </p>

          <Link
            to="/#featured-products"
            className="inline-block border border-[#d5b77b] bg-[#d5b77b] px-8 py-3 font-semibold text-[#171511] transition hover:bg-transparent hover:text-[#f5ead5]"
          >
            Explore Collection
          </Link>
        </div>

        <div className="flex justify-center">
          <div className="flex h-72 w-72 items-center justify-center rounded-full border border-[#d5b77b]/40 bg-[#d5b77b]/10 md:h-96 md:w-96">
            <span className="text-center text-8xl">♛</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Banner;

