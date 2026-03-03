import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff, LockKeyhole } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { type FormEvent, useState } from "react";

const CORRECT_PASSWORD = "Aashish62024";
const SESSION_KEY = "lotus_unlocked";

interface PasswordGateProps {
  children: React.ReactNode;
}

export default function PasswordGate({ children }: PasswordGateProps) {
  const [unlocked, setUnlocked] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(SESSION_KEY) === "true";
    } catch {
      return false;
    }
  });
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isShaking, setIsShaking] = useState(false);

  if (unlocked) {
    return <>{children}</>;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (password === CORRECT_PASSWORD) {
      try {
        sessionStorage.setItem(SESSION_KEY, "true");
      } catch {
        // sessionStorage unavailable — proceed anyway
      }
      setError("");
      setUnlocked(true);
    } else {
      setError("Incorrect password. Please try again.");
      setIsShaking(true);
      setPassword("");
      setTimeout(() => setIsShaking(false), 600);
    }
  }

  return (
    <div
      className="lotus-page-bg min-h-screen flex items-center justify-center px-4 py-10"
      style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
    >
      {/* Decorative petal blobs */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none overflow-hidden"
      >
        <div
          className="absolute -top-32 -left-32 w-96 h-96 rounded-full opacity-30"
          style={{
            background:
              "radial-gradient(circle, oklch(0.85 0.12 345) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full opacity-25"
          style={{
            background:
              "radial-gradient(circle, oklch(0.82 0.14 355) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute top-1/2 left-3/4 w-64 h-64 rounded-full opacity-20"
          style={{
            background:
              "radial-gradient(circle, oklch(0.88 0.10 340) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Gate card */}
      <motion.div
        className="lotus-card relative w-full max-w-sm rounded-3xl shadow-2xl overflow-hidden"
        style={{
          boxShadow:
            "0 20px 60px oklch(0.52 0.19 352 / 0.18), 0 4px 16px oklch(0.52 0.19 352 / 0.10)",
        }}
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Top gradient stripe */}
        <div
          className="h-1.5 w-full"
          style={{
            background:
              "linear-gradient(90deg, oklch(0.42 0.17 345), oklch(0.52 0.19 352), oklch(0.65 0.14 355), oklch(0.52 0.19 352), oklch(0.42 0.17 345))",
          }}
        />

        <div className="px-8 py-10 text-center">
          {/* Logo */}
          <motion.div
            className="flex justify-center mb-4"
            whileHover={{ scale: 1.05, rotate: 3 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <img
              src="/assets/generated/lotus-logo-transparent.dim_240x240.png"
              alt="Lotus Beauty Parlour Logo"
              width={96}
              height={96}
              className="object-contain"
              style={{
                filter: "drop-shadow(0 4px 12px oklch(0.52 0.19 352 / 0.3))",
              }}
            />
          </motion.div>

          {/* Title */}
          <h1
            className="font-script leading-none mb-1"
            style={{
              fontFamily: "Fraunces, Georgia, serif",
              fontSize: "clamp(2rem, 7vw, 2.8rem)",
              color: "oklch(0.42 0.17 345)",
              fontWeight: 600,
            }}
          >
            Lotus
          </h1>
          <p
            className="tracking-widest text-xs uppercase mb-6"
            style={{
              color: "oklch(0.56 0.06 345)",
              letterSpacing: "0.25em",
            }}
          >
            Beauty Parlour
          </p>

          {/* Divider */}
          <div className="flex items-center justify-center gap-3 mb-7">
            <div
              className="h-px flex-1"
              style={{ background: "oklch(0.52 0.19 352 / 0.25)" }}
            />
            <LockKeyhole
              size={16}
              style={{ color: "oklch(0.52 0.19 352 / 0.6)" }}
            />
            <div
              className="h-px flex-1"
              style={{ background: "oklch(0.52 0.19 352 / 0.25)" }}
            />
          </div>

          {/* Heading */}
          <p
            className="text-base mb-6 font-serif"
            style={{ color: "oklch(0.38 0.07 345)" }}
          >
            Enter password to continue
          </p>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            animate={isShaking ? { x: [0, -8, 8, -6, 6, -4, 4, 0] } : { x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="space-y-3">
              <div className="text-left">
                <Label htmlFor="password-input" className="sr-only">
                  Password
                </Label>
                <div className="relative">
                  <Input
                    id="password-input"
                    data-ocid="password.input"
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (error) setError("");
                    }}
                    autoComplete="current-password"
                    className="pr-10 text-center"
                    style={{
                      borderColor: error
                        ? "oklch(0.55 0.22 25)"
                        : "oklch(0.88 0.06 350)",
                      background: "oklch(0.99 0.01 355)",
                      color: "oklch(0.28 0.05 340)",
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 transition-opacity hover:opacity-70"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    style={{ color: "oklch(0.56 0.06 345)" }}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {/* Error message */}
              <AnimatePresence>
                {error && (
                  <motion.p
                    data-ocid="password.error_state"
                    className="text-sm text-center"
                    style={{ color: "oklch(0.50 0.22 25)" }}
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                    role="alert"
                  >
                    {error}
                  </motion.p>
                )}
              </AnimatePresence>

              <Button
                data-ocid="password.submit_button"
                type="submit"
                className="w-full py-5 rounded-xl font-serif text-base transition-all duration-300"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.52 0.19 352), oklch(0.46 0.18 345))",
                  color: "oklch(0.99 0 0)",
                  border: "none",
                  boxShadow: "0 6px 20px oklch(0.52 0.19 352 / 0.35)",
                  letterSpacing: "0.01em",
                }}
              >
                Unlock
              </Button>
            </div>
          </motion.form>
        </div>

        {/* Bottom stripe */}
        <div
          className="h-1 w-full"
          style={{
            background:
              "linear-gradient(90deg, transparent, oklch(0.52 0.19 352 / 0.4), transparent)",
          }}
        />
      </motion.div>
    </div>
  );
}
