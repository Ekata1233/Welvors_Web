
import type {
  RazorpayConstructor,
} from "../types/event-payment.types";

// ======================================================
// RAZORPAY SCRIPT CONFIGURATION
// ======================================================

const RAZORPAY_SCRIPT_URL =
  "https://checkout.razorpay.com/v1/checkout.js";

const RAZORPAY_SCRIPT_ID =
  "welvors-razorpay-checkout-script";

// ======================================================
// RAZORPAY WINDOW TYPE
// ======================================================

type RazorpayWindow = Window & {
  Razorpay?: RazorpayConstructor;
};

// ======================================================
// SHARED SCRIPT LOADING PROMISE
// ======================================================

let razorpayLoadingPromise:
  Promise<RazorpayConstructor> | null = null;

// ======================================================
// LOAD RAZORPAY SDK
// ======================================================

export const loadRazorpay = async (): Promise<RazorpayConstructor> => {

  if (typeof window === "undefined") {

    throw new Error(
      "Razorpay is only available in the browser.",
    );

  }

  const razorpayWindow =
    window as RazorpayWindow;

  // Razorpay is already available.

  if (razorpayWindow.Razorpay) {

    return razorpayWindow.Razorpay;

  }

  // Reuse existing loading request.

  if (razorpayLoadingPromise) {

    return razorpayLoadingPromise;

  }

  const loadingPromise =
    new Promise<RazorpayConstructor>(
      (resolve, reject) => {

        // Remove previous unsuccessful script.

        const existingScript =
          document.getElementById(
            RAZORPAY_SCRIPT_ID,
          );

        existingScript?.remove();

        // Create Razorpay script.

        const script =
          document.createElement("script");

        script.id = RAZORPAY_SCRIPT_ID;

        script.src = RAZORPAY_SCRIPT_URL;

        script.async = true;

        // Script loading timeout.

        const timeout = window.setTimeout(
          () => {

            script.remove();

            reject(
              new Error(
                "Payment gateway loading timed out.",
              ),
            );

          },

          15000,
        );

        // Script loaded successfully.

        script.onload = () => {

          window.clearTimeout(timeout);

          if (!razorpayWindow.Razorpay) {

            script.remove();

            reject(
              new Error(
                "Razorpay could not be initialized.",
              ),
            );

            return;
          }

          resolve(
            razorpayWindow.Razorpay,
          );

        };

        // Script loading failed.

        script.onerror = () => {

          window.clearTimeout(timeout);

          script.remove();

          reject(
            new Error(
              "Unable to load the payment gateway. Please check your internet connection.",
            ),
          );

        };

        document.head.appendChild(script);

      },
    );

  razorpayLoadingPromise =
    loadingPromise.catch((error) => {

      razorpayLoadingPromise = null;

      throw error;

    });

  return razorpayLoadingPromise;

};
