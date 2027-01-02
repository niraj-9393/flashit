import { useContext, useState, type FormEvent } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router";
import { AuthContext } from "@/context/authContext";
import { backendUrl } from "@/lib/constants";

type AddressFormData = {
  fullName: string;
  phone: string;
  addressLine: string;
  landmark: string;
  city: string;
  state: string;
  pincode: string;
};

type LocationState = {
  from?: string;
};

const initialFormData: AddressFormData = {
  fullName: "",
  phone: "",
  addressLine: "",
  landmark: "",
  city: "",
  state: "",
  pincode: "",
};

const inputClassName =
  "w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100 disabled:bg-gray-100";

function AddAddress() {
  const navigate = useNavigate();
  const location = useLocation();
  const auth = useContext(AuthContext);
  const [formData, setFormData] = useState(initialFormData);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const response = await axios.post(
        `${backendUrl}/user/address`,
        formData,
        { withCredentials: true },
      );

      if (!response.data.success || !Array.isArray(response.data.addresses)) {
        setError("Unable to save your address. Please try again.");
        return;
      }

      if (auth?.user) {
        auth.setUser({ ...auth.user, address: response.data.addresses });
      }

      const state = location.state as LocationState | null;
      const returnTo =
        state?.from?.startsWith("/") && !state.from.startsWith("//")
          ? state.from
          : "/cart";
      navigate(returnTo, { replace: true });
    } catch (requestError) {
      if (axios.isAxiosError(requestError)) {
        setError(
          requestError.response?.data?.message ??
            "Unable to save your address. Please try again.",
        );
      } else {
        setError("Unable to save your address. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const updateField = (field: keyof AddressFormData, value: string) => {
    setFormData((current) => ({ ...current, [field]: value }));
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-10">
      <section className="w-full max-w-2xl rounded-2xl border border-gray-100 bg-white p-6 shadow-lg sm:p-8">
        <h1 className="mb-6 text-2xl font-bold text-gray-900">Add a new address</h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          {error && (
            <p
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {error}
            </p>
          )}

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label htmlFor="fullName" className="text-sm font-medium text-gray-700">
                Full name
              </label>
              <input
                id="fullName"
                name="fullName"
                autoComplete="name"
                value={formData.fullName}
                onChange={(event) => updateField("fullName", event.target.value)}
                className={inputClassName}
                required
                disabled={isLoading}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="phone" className="text-sm font-medium text-gray-700">
                Phone number
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                value={formData.phone}
                onChange={(event) => updateField("phone", event.target.value)}
                className={inputClassName}
                required
                disabled={isLoading}
              />
            </div>

            <div className="flex flex-col gap-2 sm:col-span-2">
              <label
                htmlFor="addressLine"
                className="text-sm font-medium text-gray-700"
              >
                Address
              </label>
              <textarea
                id="addressLine"
                name="addressLine"
                autoComplete="street-address"
                value={formData.addressLine}
                onChange={(event) => updateField("addressLine", event.target.value)}
                className={inputClassName}
                rows={3}
                required
                disabled={isLoading}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="landmark" className="text-sm font-medium text-gray-700">
                Landmark <span className="font-normal text-gray-400">(optional)</span>
              </label>
              <input
                id="landmark"
                name="landmark"
                value={formData.landmark}
                onChange={(event) => updateField("landmark", event.target.value)}
                className={inputClassName}
                disabled={isLoading}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="city" className="text-sm font-medium text-gray-700">
                City
              </label>
              <input
                id="city"
                name="city"
                autoComplete="address-level2"
                value={formData.city}
                onChange={(event) => updateField("city", event.target.value)}
                className={inputClassName}
                required
                disabled={isLoading}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="state" className="text-sm font-medium text-gray-700">
                State
              </label>
              <input
                id="state"
                name="state"
                autoComplete="address-level1"
                value={formData.state}
                onChange={(event) => updateField("state", event.target.value)}
                className={inputClassName}
                required
                disabled={isLoading}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="pincode" className="text-sm font-medium text-gray-700">
                PIN code
              </label>
              <input
                id="pincode"
                name="pincode"
                autoComplete="postal-code"
                value={formData.pincode}
                onChange={(event) => updateField("pincode", event.target.value)}
                className={inputClassName}
                required
                disabled={isLoading}
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full cursor-pointer rounded-lg bg-green-600 py-3 font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
            disabled={isLoading}
          >
            {isLoading ? "Saving address..." : "Save address"}
          </button>
        </form>
      </section>
    </main>
  );
}

export default AddAddress;
