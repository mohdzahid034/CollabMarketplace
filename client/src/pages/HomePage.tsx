
import { Link } from "react-router";
import collabImage from "../assets/collabImage.png";

function HomePage() {
  return (
    <main className="min-h-screen bg-[#faf9ff] text-slate-900 overflow-hidden">

      {/* HERO SECTION */}
      <section className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 pt-8 lg:pt-10 pb-12">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-6 items-center ">

          {/* LEFT CONTENT */}
          <div className="space-y-6 lg:pr-4">

            {/* BADGE */}
            <div className="inline-flex items-center gap-2 bg-violet-100 text-violet-700 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold">
              <span className="text-lg">🚀</span>
              Creator × Brand Collaboration Platform
            </div>

            {/* HEADING */}
            <h1 className=" text-4xl text-center lg:text-start sm:text-3xl xl:text-[52px] font-extrabold tracking-tight leading-[1.15]">
              Connect Brands with <br></br>The Right{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-600">
                Creators
              </span>
            </h1>

            {/* DESCRIPTION */}
            <p className="text-[16px] lg:text-[22px] text-center lg:text-left text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Discover, collaborate, and grow with verified creators.
              Launch campaigns, manage projects, and make secure
              payments — all in one place.
            </p>

            {/* CTA BUTTONS */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">

              <Link
                to="/signup"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-gradient-to-r from-violet-600 to-indigo-600 text-white py-3 lg:py-4 rounded-full font-semibold shadow-lg shadow-violet-200 hover:shadow-xl hover:-translate-y-0.5 transition-all px-7"
              >
                Get Started Free
                <span className="text-xl">→</span>
              </Link>

              <Link
                to="/how-it-works"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-white border border-violet-300 text-slate-900 px-7 py-3 lg:py-4 rounded-full font-semibold hover:bg-violet-50 transition-all"
              >
                <span className="text-violet-600 text-lg">▷</span>
                See How It Works
              </Link>

            </div>


            {/* KEY BENEFITS */}
            <div className="flex items-center justify-center lg:justify-start gap-y-4 pt-4">

              <div className="flex items-center gap-3 pr-5 sm:pr-7">
                <span className="hidden lg:inline text-3xl text-violet-600">♢</span>
                <span className="text-sm text-center lg:text-left font-semibold">
                  Verified Creators
                </span>
              </div>

              <div className="flex items-center gap-3 px-5 sm:px-7 border-l border-violet-200">
                <span className="hidden lg:inline text-3xl text-violet-600">▱</span>
                <span className="text-sm text-center lg:text-left font-semibold">
                  Secure Payments
                  <br />
                  (Escrow)
                </span>
              </div>

              <div className="flex items-center gap-3 px-5 sm:px-7 border-l border-violet-200">
                <span className="hidden lg:inline text-3xl text-violet-600">ϟ</span>
                <span className="text-sm text-center lg:text-left font-semibold">
                  Campaigns to
                  <br />
                  Real Results
                </span>
              </div>

            </div>

          </div>

          {/* RIGHT HERO IMAGE */}
          <div className="relative flex items-center justify-center">

            <div className="relative inline-block overflow-hidden">
              <img
                src={collabImage}
                alt="CollabMarketplace creators and brands"
                className="block w-full h-auto rounded-2xl"
              />
              {/* Top & Bottom 10px fade */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#faf9ff] to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#faf9ff] to-transparent" />
              {/* Left & Right 10px fade */}
              <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#faf9ff] to-transparent" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#faf9ff] to-transparent" />
            </div>





          </div>

        </div>
      </section>

      {/* PLATFORM STATISTICS */}
      <section className="max-w-[1300px] mx-auto px-5 sm:px-8 pb-12">

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-6 bg-violet-50/80 border border-violet-100 rounded-3xl px-5 sm:px-8 py-7 shadow-sm">

          {[
            {
              value: "10,000+",
              label: "Verified Creators",
              icon: "♧",
            },
            {
              value: "1,200+",
              label: "Brand Partners",
              icon: "▥",
            },
            {
              value: "5,000+",
              label: "Successful Campaigns",
              icon: "⚑",
            },
            {
              value: "50M+",
              label: "Total Reach",
              icon: "▥",
            },
          ].map((stat, index) => (
            <div
              key={stat.label}
              className={`flex items-center justify-center gap-3 ${index !== 0
                ? "lg:border-l lg:border-violet-200"
                : ""
                }`}
            >
              <span className="text-3xl sm:text-4xl text-violet-600">
                {stat.icon}
              </span>

              <div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  {stat.value}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}

        </div>
      </section>

      {/* TRUSTED BRANDS */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pb-16 text-center">

        <h2 className="text-lg font-bold text-slate-800 mb-8">
          Trusted by growing brands
        </h2>

        <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-6 sm:gap-x-12">

          {[
            "NovaTech",
            "GlowBeauty",
            "HomeStyle",
            "FitX",
            "UrbanWear",
          ].map((brand) => (
            <div
              key={brand}
              className="flex items-center gap-2 text-slate-500 font-bold text-base sm:text-lg"
            >
              <span className="text-2xl text-slate-600">✦</span>
              {brand}
            </div>
          ))}

        </div>
      </section>

    </main>
  );
}

export default HomePage;
