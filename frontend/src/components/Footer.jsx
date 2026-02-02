// Footer.jsx
export default function Footer() {
  return (
    <footer className="bg-[#111111] text-white pt-10 md:pt-12">
      {/* Top banner */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="bg-[#111111] rounded-3xl md:rounded-4xl border border-white/10 px-6 py-7 sm:px-8 sm:py-8 lg:px-10 lg:py-9 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 sm:gap-6">
          {/* Text */}
          <div className="max-w-xl">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold leading-tight">
              STAY UP TO DATE ABOUT
              <br className="hidden sm:block" /> OUR LATEST OFFERS
            </h2>
          </div>

          {/* Form */}
          <form className="w-full max-w-md flex flex-col gap-3">
            <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm">
              <span className="text-gray-400 text-lg">✉️</span>
              <input
                type="email"
                placeholder="Enter your email address"
                className="w-full bg-transparent text-sm sm:text-base text-gray-900 placeholder:text-gray-400 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-full bg-white text-gray-900 font-semibold text-sm sm:text-base py-2.5 sm:py-3 hover:bg-gray-200 transition"
            >
              Subscribe to Newsletter
            </button>
          </form>
        </div>
      </div>

      {/* Main footer */}
      <div className="bg-[#f4f4f4] text-[#111111] mt-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-10 pb-6 sm:pb-8 lg:pb-10">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">
            {/* Brand & socials */}
            <div className="lg:w-2/5">
              <div className="text-2xl sm:text-3xl font-extrabold tracking-widest mb-4">
                SHOP.CO
              </div>
              <p className="text-sm text-gray-600 max-w-xs mb-5">
                We have clothes that suits your style and which you’re proud to
                wear. From women to men.
              </p>
              <div className="flex items-center gap-3">
                {["T", "F", "I", "G"].map((icon) => (
                  <button
                    key={icon}
                    className="h-8 w-8 flex items-center justify-center rounded-full bg-white text-xs shadow-sm hover:bg-black hover:text-white transition"
                  >
                    {icon}
                  </button>
                ))}
              </div>
            </div>

            {/* Link columns */}
            <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8 text-sm">
              <div>
                <h3 className="font-semibold mb-3 text-xs tracking-[0.16em] text-gray-500">
                  COMPANY
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li>About</li>
                  <li>Features</li>
                  <li>Works</li>
                  <li>Career</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-3 text-xs tracking-[0.16em] text-gray-500">
                  HELP
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li>Customer Support</li>
                  <li>Delivery Details</li>
                  <li>Terms & Conditions</li>
                  <li>Privacy Policy</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-3 text-xs tracking-[0.16em] text-gray-500">
                  FAQ
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li>Account</li>
                  <li>Manage Deliveries</li>
                  <li>Orders</li>
                  <li>Payments</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-3 text-xs tracking-[0.16em] text-gray-500">
                  RESOURCES
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li>Free eBooks</li>
                  <li>Development Tutorial</li>
                  <li>How to - Blog</li>
                  <li>Youtube Playlist</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-8 pt-4 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
            <p>Shop.co © 2000-2023, All Rights Reserved</p>
            <div className="flex items-center gap-2">
              {["VISA", "MC", "PP", "AP", "GP"].map((p) => (
                <span
                  key={p}
                  className="px-3 py-1 rounded-md bg-white text-[10px] font-semibold shadow-sm"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}