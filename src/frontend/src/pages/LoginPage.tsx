import { Loader2 } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef } from "react";
import type { NavigateFn } from "../App";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useMyProfile, useRegisterUser } from "../hooks/useQueries";

interface LoginPageProps {
  navigate: NavigateFn;
}

export default function LoginPage({ navigate }: LoginPageProps) {
  const {
    login,
    identity,
    isLoggingIn,
    isLoginSuccess,
    isLoginError,
    loginError,
  } = useInternetIdentity();
  const { data: profile } = useMyProfile();
  const registerMutation = useRegisterUser();
  const navigateRef = useRef(navigate);
  const registerRef = useRef(registerMutation.mutate);
  navigateRef.current = navigate;
  registerRef.current = registerMutation.mutate;

  // After login, ensure profile exists
  useEffect(() => {
    if (identity && profile === null) {
      const principal = identity.getPrincipal().toString();
      const shortName = `User_${principal.slice(0, 6)}`;
      registerRef.current({
        displayName: shortName,
        email: "",
      });
    }
  }, [identity, profile]);

  // Redirect after login
  useEffect(() => {
    if (isLoginSuccess && identity) {
      const t = setTimeout(() => navigateRef.current({ name: "home" }), 500);
      return () => clearTimeout(t);
    }
  }, [isLoginSuccess, identity]);

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ backgroundColor: "oklch(0.14 0 0)" }}
      data-ocid="login.section"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        {/* Brand */}
        <div className="text-center mb-12">
          <div
            className="font-heading font-bold text-5xl tracking-[0.2em] mb-3"
            style={{ color: "oklch(0.737 0.148 82.5)" }}
          >
            LUXE
          </div>
          <p style={{ color: "oklch(0.73 0.015 72)" }} className="text-sm">
            Premium Shopping, Redefined
          </p>
        </div>

        <div
          className="rounded-2xl p-8"
          style={{
            backgroundColor: "oklch(0.18 0 0)",
            border: "1px solid oklch(0.737 0.148 82.5 / 0.2)",
          }}
          data-ocid="login.modal"
        >
          <h1
            className="font-heading font-bold text-xl tracking-wide uppercase mb-2 text-center"
            style={{ color: "oklch(0.95 0.012 78)" }}
          >
            Welcome Back
          </h1>
          <p
            className="text-center text-sm mb-8"
            style={{ color: "oklch(0.73 0.015 72)" }}
          >
            Sign in to access your account, orders, and wishlist.
          </p>

          {isLoginError && (
            <div
              className="mb-4 p-3 rounded-md text-sm text-center"
              style={{
                backgroundColor: "oklch(0.577 0.245 27.325 / 0.15)",
                color: "oklch(0.8 0.15 27)",
              }}
              data-ocid="login.error_state"
            >
              {loginError?.message || "Login failed. Please try again."}
            </div>
          )}

          <button
            type="button"
            onClick={login}
            disabled={isLoggingIn}
            className="w-full py-4 rounded-md font-heading font-bold text-sm tracking-widest uppercase transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-60"
            style={{
              backgroundColor: "oklch(0.737 0.148 82.5)",
              color: "oklch(0.14 0 0)",
            }}
            onMouseEnter={(e) => {
              if (!isLoggingIn) {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                  "oklch(0.81 0.14 84)";
                (e.currentTarget as HTMLButtonElement).style.transform =
                  "translateY(-2px)";
              }
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                "oklch(0.737 0.148 82.5)";
              (e.currentTarget as HTMLButtonElement).style.transform = "none";
            }}
            data-ocid="login.primary_button"
          >
            {isLoggingIn ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Signing In...
              </>
            ) : (
              "Sign In Securely"
            )}
          </button>

          <p
            className="text-xs text-center mt-6"
            style={{ color: "oklch(0.73 0.015 72)" }}
          >
            Powered by Internet Identity &mdash; no passwords required.
          </p>
        </div>

        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={() => navigate({ name: "home" })}
            className="text-sm transition-colors"
            style={{ color: "oklch(0.73 0.015 72)" }}
            data-ocid="login.link"
          >
            Continue as guest &rarr;
          </button>
        </div>
      </motion.div>
    </div>
  );
}
