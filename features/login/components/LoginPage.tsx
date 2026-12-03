
"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { CheckCircle2, Heart } from "lucide-react";

import LoginForm from "./LoginForm";
import OtpVerification from "./OtpVerification";
import BasicInfoForm from "./BasicInfoForm";

import { logoutUser } from "../services/login.service";

import {
  getSafeRedirectUrl,
} from "../utils/login-redirect.utils";

// ======================================================
// LOGIN STEPS
// ======================================================

type LoginStep =
  | "phone"
  | "otp"
  | "checking"
  | "basic-info"
  | "completed";

// ======================================================
// LOGIN PAGE
// ======================================================

export default function LoginPage() {

  const router = useRouter();

  const searchParams = useSearchParams();

  // ====================================================
  // STEP 1 - GET REDIRECT PARAMETERS
  // ====================================================

  const packageName =
    searchParams.get("package");

  const priceId =
    searchParams.get("priceId");

  const resumeAddMoney =
    searchParams.get("action") === "add-money";

  const returnToWallet =
    resumeAddMoney ||
    searchParams.get("returnTo") === "wallet";

  // ================= NEW REDIRECT PARAMETER =================

  const redirectUrl = getSafeRedirectUrl(
    searchParams.get("redirect"),
  );

  // ================= EVENT CHECKOUT CHECK =================

  const isEventCheckout = Boolean(
    redirectUrl &&
    /^\/events\/[^/?#]+\/checkout(?:[?#]|$)/.test(
      redirectUrl,
    ),
  );

  // ====================================================
  // STEP 2 - DETERMINE LOGIN DESTINATION
  // ====================================================

  const destination = redirectUrl
    ? redirectUrl
    : packageName && priceId
      ? `/packages?${new URLSearchParams({
          package: packageName,
          priceId,
        })}`
      : resumeAddMoney
        ? "/wallet?action=add-money"
        : returnToWallet
          ? "/wallet"
          : "/";

  // ====================================================
  // STEP 3 - REDIRECT LABEL
  // ====================================================

  const returnLabel = isEventCheckout
    ? "event checkout"
    : redirectUrl
      ? "your requested page"
      : packageName && priceId
        ? "packages"
        : returnToWallet
          ? "wallet"
          : null;

  const redirectMessage = returnLabel
    ? `Returning to ${returnLabel}…`
    : "Redirecting to home page…";

  const redirectButtonLabel = isEventCheckout
    ? "Continue to Checkout"
    : returnLabel
      ? `Back to ${returnLabel}`
      : "Go to Home";

  // ====================================================
  // STEP 4 - LOGIN STATES
  // ====================================================

  const [step, setStep] =
    useState<LoginStep>("phone");

  const [phoneNumber, setPhoneNumber] =
    useState("");

  const redirectTimer = useRef<
    ReturnType<typeof setTimeout> | null
  >(null);

  /* ---------------------------------------------------------------------- */
  /* OTP SENT                                                               */
  /* ---------------------------------------------------------------------- */

  const handleOtpSent = (phone: string) => {

    setPhoneNumber(phone);

    setStep("otp");
  };

  /* ---------------------------------------------------------------------- */
  /* OTP VERIFIED                                                           */
  /* ---------------------------------------------------------------------- */

  const handleVerified = async (
    isExistingUser: boolean,
  ) => {

    // Existing user

    if (isExistingUser) {

      setStep("checking");

      router.replace(destination);

      return;
    }

    // New user - Complete basic information

    setStep("basic-info");
  };

  /* ---------------------------------------------------------------------- */
  /* BASIC INFO COMPLETED                                                   */
  /* ---------------------------------------------------------------------- */

  const handleBasicInfoCompleted = () => {

    setStep("completed");

    if (redirectTimer.current) {
      clearTimeout(redirectTimer.current);
    }

    redirectTimer.current = setTimeout(() => {

      router.replace(destination);

    }, 1200);
  };

  /* ---------------------------------------------------------------------- */
  /* START AGAIN                                                            */
  /* ---------------------------------------------------------------------- */

  const handleStartAgain = () => {

    if (redirectTimer.current) {
      clearTimeout(redirectTimer.current);
    }

    void logoutUser();

    setPhoneNumber("");

    setStep("phone");
  };

  /* ---------------------------------------------------------------------- */
  /* CLEANUP                                                                */
  /* ---------------------------------------------------------------------- */

  useEffect(() => {

    return () => {

      if (redirectTimer.current) {
        clearTimeout(redirectTimer.current);
      }

    };

  }, []);

  /* ---------------------------------------------------------------------- */
  /* UI                                                                     */
  /* ---------------------------------------------------------------------- */

  return (
    <main className="min-h-screen bg-[#f8f5f2]">

      <div className="mx-auto grid min-h-[calc(100vh-90px)] w-full max-w-[1200px] items-center gap-10 px-5 py-12 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10">

        {/* ================= LEFT CONTENT ================= */}

        <div className="hidden lg:block">

          <div className="inline-flex items-center gap-2 rounded-full border border-[#f3d7df] bg-white px-4 py-2 text-[11px] font-bold text-[#d7446b]">

            <Heart
              size={15}
              fill="currentColor"
            />

            WELVORS

          </div>

          <h1 className="mt-7 font-serif text-[54px] font-bold leading-[1.13] text-[#302929]">

            Where meaningful

            <br />

            connections

            <br />

            <span className="italic text-[#d7446b]">
              begin.
            </span>

          </h1>

          <p className="mt-6 max-w-[430px] text-[16px] leading-8 text-[#85776f]">

            Meet genuine people, discover meaningful
            connections, and start your journey with Welvors.

          </p>

          <div className="mt-8 space-y-4">

            {[
              "Mobile number verification",
              "Create your personal profile",
              "Discover meaningful connections",
            ].map((text) => (

              <div
                key={text}
                className="flex items-center gap-3 text-[13px] font-semibold text-[#514844]"
              >

                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#fff0f4] text-[#d7446b]">

                  <CheckCircle2 size={17} />

                </span>

                {text}

              </div>

            ))}

          </div>

        </div>

        {/* ================= RIGHT FORM ================= */}

        <div className="w-full min-w-0">

          <div className="mx-auto w-full max-w-[480px] rounded-[24px] border border-[#eae3de] bg-white p-6 shadow-[0_16px_60px_rgba(64,40,47,0.06)] sm:p-9">

            {/* ================= PHONE NUMBER ================= */}

            {step === "phone" ? (

              <LoginForm
                onOtpSent={handleOtpSent}
              />

            ) : step === "otp" ? (

              /* ================= OTP VERIFICATION ================= */

              <OtpVerification
                phoneNumber={phoneNumber}
                onVerified={handleVerified}
                onBack={() => setStep("phone")}
              />

            ) : step === "checking" ? (

              /* ================= EXISTING USER SUCCESS ================= */

              <div
                role="status"
                className="py-12 text-center"
              >

                <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#f7dce5] border-t-[#d7446b]" />

                <h2 className="mt-5 text-lg font-bold text-[#302929]">

                  Login Successful!

                </h2>

                <p className="mt-2 text-sm text-[#85776f]">

                  {redirectMessage}

                </p>

                <button
                  type="button"
                  onClick={() =>
                    router.replace(destination)
                  }
                  className="mt-5 text-sm font-semibold text-[#d7446b]"
                >

                  {redirectButtonLabel}

                </button>

              </div>

            ) : step === "basic-info" ? (

              /* ================= NEW USER BASIC INFORMATION ================= */

              <BasicInfoForm
                onCompleted={handleBasicInfoCompleted}
              />

            ) : (

              /* ================= PROFILE COMPLETED ================= */

              <div
                role="status"
                className="py-10 text-center"
              >

                <CheckCircle2
                  size={48}
                  className="mx-auto text-green-600"
                />

                <h2 className="mt-5 text-2xl font-bold text-[#302929]">

                  Profile Saved Successfully!

                </h2>

                <p className="mt-3 text-sm text-[#85776f]">

                  {redirectMessage}

                </p>

                <button
                  type="button"
                  onClick={() =>
                    router.replace(destination)
                  }
                  className="mt-5 text-sm font-semibold text-[#d7446b]"
                >

                  {redirectButtonLabel}

                </button>

              </div>

            )}

          </div>

        </div>

      </div>

    </main>
  );
}
