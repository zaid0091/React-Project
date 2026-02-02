import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

function CartPage() {
  const { cartItems, total, removeFromCart, updateQuantity } = useCart();
  const BASEURL = import.meta.env.VITE_DJANGO_BASE_URL;
  console.log("Cart Items:", cartItems);

  return (
    <div className="pt-24 min-h-screen bg-linear-to-b from-slate-50 to-slate-100 px-4 pb-12">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-center text-3xl sm:text-4xl font-extrabold tracking-tight mb-8">
          🛒 Your Cart
        </h1>

        {cartItems.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 px-6 py-10 text-center">
            <p className="text-slate-500 mb-4">
              Your cart is empty. Let&apos;s fix that.
            </p>
            <Link
              to="/"
              className="inline-flex items-center justify-center rounded-full bg-slate-900 text-white px-6 py-2 text-sm font-semibold hover:bg-black transition"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-3xl shadow-lg border border-slate-100 p-6 sm:p-8 space-y-6">
            {/* Items */}
            <div className="space-y-5 max-h-[60vh] overflow-y-auto pr-1">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4 last:border-b-0 last:pb-0"
                >
                  <div className="flex items-center gap-4 flex-1">
                    {item.product_image && (
                      <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-slate-50 flex items-center justify-center overflow-hidden">
                        <img
                          src={`${BASEURL}${item.product_image}`}
                          alt={item.product_name}
                          className="w-full h-full object-contain"
                        />
                      </div>
                    )}

                    <div>
                      <h2 className="text-sm sm:text-base font-semibold text-slate-900">
                        {item.product_name}
                      </h2>
                      <p className="text-sm text-slate-500 mt-1">
                        ${item.product_price}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="flex items-center rounded-full border border-slate-200 bg-slate-50">
                      <button
                        className="px-3 py-1 text-sm text-slate-700 hover:bg-slate-100 rounded-l-full"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                      >
                        -
                      </button>
                      <span className="px-3 text-sm font-medium">
                        {item.quantity}
                      </span>
                      <button
                        className="px-3 py-1 text-sm text-slate-700 hover:bg-slate-100 rounded-r-full"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                      >
                        +
                      </button>
                    </div>

                    <button
                      className="text-xs sm:text-sm font-medium text-red-500 hover:text-red-600"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-base sm:text-lg font-semibold text-slate-900">
                  Order Summary
                </h2>
                <p className="text-xs sm:text-sm text-slate-500">
                  Shipping and taxes calculated at checkout.
                </p>
              </div>

              <div className="flex items-center gap-6">
                <div className="text-right">
                  <p className="text-xs text-slate-500 uppercase tracking-wide">
                    Total
                  </p>
                  <p className="text-xl sm:text-2xl font-bold text-slate-900">
                    ${total.toFixed(2)}
                  </p>
                </div>

                <Link
                  to="/checkout"
                  className="inline-flex items-center justify-center rounded-full bg-slate-900 text-white px-6 py-2.5 text-sm font-semibold hover:bg-black transition whitespace-nowrap"
                >
                  Proceed to Checkout
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CartPage;