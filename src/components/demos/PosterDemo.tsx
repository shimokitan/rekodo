import React, { useState } from "react";
import {
  PosterFrame,
  PosterHeader,
  PosterField,
  Input,
  Button,
} from "@rekodo/react";
import { Eye, EyeOff, ArrowRight, Check } from "lucide-react";
import { ComponentPreview } from "../ComponentPreview";

const SIGNUP_RECIPE_CODE = `import { useState } from "react";
import {
  PosterFrame,
  PosterHeader,
  PosterField,
  Input,
  Button,
} from "@rekodo/react";
import { Eye, EyeOff } from "lucide-react";

export function SignUpPoster() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <PosterFrame accent="rose" corners className="w-full max-w-2xl">
      <PosterHeader
        accent="rose"
        rule="vertical"
        eyebrow="Shimokitazawa · Member Pass"
        title={
          <>
            JOIN THE
            <br />
            <span className="text-rose-600">LATE NIGHT</span>
            <br />
            SETLIST.
          </>
        }
      />

      <form className="mt-12 space-y-10" onSubmit={(e) => e.preventDefault()}>
        <PosterField index="01" label="Username" hint="Public handle" htmlFor="handle" accent="rose">
          <Input
            id="handle"
            variant="underline"
            accent="rose"
            size="display"
            placeholder="shimokita_kid"
          />
        </PosterField>

        <div className="grid gap-8 md:grid-cols-2">
          <PosterField index="02" label="Email" htmlFor="email" accent="rose">
            <Input
              id="email"
              type="email"
              variant="underline"
              accent="rose"
              size="lg"
              placeholder="you@shimokita.jp"
            />
          </PosterField>

          <PosterField index="03" label="Password" htmlFor="password" accent="rose">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              variant="underline"
              accent="rose"
              size="lg"
              placeholder="••••••••"
              rightElement={
                <button
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="p-1 text-zinc-500 hover:text-white transition-colors cursor-pointer"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              }
            />
          </PosterField>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pt-4">
          <p className="max-w-xs text-xs text-zinc-500">
            Save favorite venues, build setlists, and get notified for basement shows.
          </p>
          <Button type="submit" variant="poster" size="lg">
            Create Account
          </Button>
        </div>
      </form>
    </PosterFrame>
  );
}`;

const SIGNIN_RECIPE_CODE = `import {
  PosterFrame,
  PosterHeader,
  PosterField,
  Input,
  Button,
} from "@rekodo/react";

export function SignInPoster() {
  return (
    <PosterFrame accent="violet" corners={false} rail className="w-full max-w-xl">
      <PosterHeader
        accent="violet"
        rule="inline"
        title="SHIMOKITA"
        subtitle="Sign in to your pedalboard and listening archive."
      />

      <form className="mt-10 space-y-8" onSubmit={(e) => e.preventDefault()}>
        <PosterField index="01" label="Email" htmlFor="signin-email" accent="violet">
          <Input
            id="signin-email"
            type="email"
            variant="underline"
            accent="violet"
            size="lg"
            placeholder="you@shimokita.jp"
          />
        </PosterField>

        <PosterField index="02" label="Password" htmlFor="signin-password" accent="violet">
          <Input
            id="signin-password"
            type="password"
            variant="underline"
            accent="violet"
            size="lg"
            placeholder="••••••••"
          />
        </PosterField>

        <div className="pt-2">
          <Button type="submit" variant="brutalist" size="lg">
            Sign In
          </Button>
        </div>
      </form>
    </PosterFrame>
  );
}`;

const HEADER_VARIANTS_CODE = `import { PosterHeader } from "@rekodo/react";

export function PosterHeaderRules() {
  return (
    <div className="w-full max-w-xl space-y-10">
      <PosterHeader
        accent="rose"
        rule="vertical"
        eyebrow="Vertical Rule"
        title={
          <>
            BASEMENT <span className="text-rose-600">LIVE</span>
          </>
        }
      />
      <PosterHeader
        accent="violet"
        rule="inline"
        eyebrow="Inline Rule"
        title="ECHO STATION"
      />
    </div>
  );
}`;

export function PosterDemo() {
  const [mode, setMode] = useState<"signup" | "signin">("signup");
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "signup" && !username.trim()) {
      setError("Please enter a username.");
      return;
    }
    if (!email.trim() || !password.trim()) {
      setError("Email and password are required.");
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const resetForm = () => {
    setUsername("");
    setEmail("");
    setPassword("");
    setSubmitted(false);
    setError(null);
  };

  return (
    <div className="space-y-10">
      <ComponentPreview
        id="auth-showcase"
        title="Shimokitazawa Entry Showcase"
        description="Sharp red/violet lines, bold italic display typography, bottom-ruled inputs, and tactile brutalist buttons — fully functional with zero fake telemetry."
        filename={mode === "signup" ? "signup-poster.tsx" : "signin-poster.tsx"}
        code={mode === "signup" ? SIGNUP_RECIPE_CODE : SIGNIN_RECIPE_CODE}
        minHeight={480}
        onReset={resetForm}
        controls={
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              Preset
            </span>
            <div className="inline-flex gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setMode("signup");
                  setSubmitted(false);
                  setError(null);
                }}
                className={`rounded-lg px-2.5 py-1 font-medium transition-all cursor-pointer ${
                  mode === "signup"
                    ? "bg-rose-600 text-white"
                    : "bg-zinc-200/70 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300"
                }`}
              >
                Sign Up (Rose Flyer)
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode("signin");
                  setSubmitted(false);
                  setError(null);
                }}
                className={`rounded-lg px-2.5 py-1 font-medium transition-all cursor-pointer ${
                  mode === "signin"
                    ? "bg-violet-600 text-white"
                    : "bg-zinc-200/70 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300"
                }`}
              >
                Sign In (Violet Stage)
              </button>
            </div>
          </div>
        }
      >
        {mode === "signup" ? (
          <PosterFrame accent="rose" corners className="w-full max-w-2xl">
            <PosterHeader
              accent="rose"
              rule="vertical"
              eyebrow="Shimokitazawa · Member Pass"
              title={
                <>
                  JOIN THE
                  <br />
                  <span className="text-rose-600">LATE NIGHT</span>
                  <br />
                  SETLIST.
                </>
              }
            />

            {submitted ? (
              <div className="mt-10 border-t border-zinc-200 dark:border-zinc-900 pt-8 space-y-5">
                <div className="inline-flex h-11 w-11 items-center justify-center border border-rose-600/50 bg-rose-600/10 text-rose-600">
                  <Check className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-2xl font-black italic uppercase tracking-tight text-zinc-950 dark:text-white">
                    You&apos;re on the list, {username}.
                  </h3>
                  <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                    Confirmation sent to <span className="font-mono text-zinc-900 dark:text-white">{email}</span>.
                  </p>
                </div>
                <Button variant="outline" size="sm" onClick={resetForm}>
                  Reset Demo
                </Button>
              </div>
            ) : (
              <form className="mt-10 space-y-9" onSubmit={handleSubmit} noValidate>
                <PosterField
                  index="01"
                  label="Username"
                  hint="Public handle"
                  htmlFor="demo-signup-handle"
                  accent="rose"
                  error={error && !username.trim() ? error : undefined}
                >
                  <Input
                    id="demo-signup-handle"
                    variant="underline"
                    accent="rose"
                    size="display"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="shimokita_kid"
                  />
                </PosterField>

                <div className="grid gap-8 md:grid-cols-2">
                  <PosterField
                    index="02"
                    label="Email"
                    htmlFor="demo-signup-email"
                    accent="rose"
                  >
                    <Input
                      id="demo-signup-email"
                      type="email"
                      variant="underline"
                      accent="rose"
                      size="lg"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@shimokita.jp"
                    />
                  </PosterField>

                  <PosterField
                    index="03"
                    label="Password"
                    htmlFor="demo-signup-password"
                    accent="rose"
                    error={error && username.trim() ? error : undefined}
                  >
                    <Input
                      id="demo-signup-password"
                      type={showPassword ? "text" : "password"}
                      variant="underline"
                      accent="rose"
                      size="lg"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      rightElement={
                        <button
                          type="button"
                          onClick={() => setShowPassword((p) => !p)}
                          aria-label={showPassword ? "Hide password" : "Show password"}
                          className="p-1 text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors cursor-pointer"
                        >
                          {showPassword ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </button>
                      }
                    />
                  </PosterField>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pt-2">
                  <div className="space-y-2">
                    <p className="max-w-xs text-xs leading-relaxed text-zinc-500">
                      Save favorite venues, build setlists, and get notified for basement shows.
                    </p>
                    <button
                      type="button"
                      onClick={() => setMode("signin")}
                      className="text-xs font-bold uppercase tracking-wider text-zinc-500 hover:text-zinc-900 dark:hover:text-white border-b border-zinc-300 dark:border-zinc-800 pb-0.5 transition-colors cursor-pointer"
                    >
                      Already have an account? Sign in
                    </button>
                  </div>

                  <Button type="submit" variant="poster" size="lg">
                    Create Account
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </form>
            )}
          </PosterFrame>
        ) : (
          <PosterFrame accent="violet" corners={false} rail className="w-full max-w-xl">
            <PosterHeader
              accent="violet"
              rule="inline"
              title="SHIMOKITA"
              subtitle="Sign in to your pedalboard and listening archive."
            />

            {submitted ? (
              <div className="mt-10 border-t border-zinc-200 dark:border-zinc-900 pt-8 space-y-4">
                <h3 className="text-2xl font-black italic uppercase tracking-tight text-zinc-950 dark:text-white">
                  Welcome back.
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  Signed in as <span className="font-mono text-zinc-900 dark:text-white">{email}</span>.
                </p>
                <Button variant="outline" size="sm" onClick={resetForm}>
                  Reset Demo
                </Button>
              </div>
            ) : (
              <form className="mt-10 space-y-8" onSubmit={handleSubmit} noValidate>
                <PosterField
                  index="01"
                  label="Email"
                  htmlFor="demo-signin-email"
                  accent="violet"
                >
                  <Input
                    id="demo-signin-email"
                    type="email"
                    variant="underline"
                    accent="violet"
                    size="lg"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@shimokita.jp"
                  />
                </PosterField>

                <PosterField
                  index="02"
                  label="Password"
                  htmlFor="demo-signin-password"
                  accent="violet"
                  error={error ?? undefined}
                >
                  <Input
                    id="demo-signin-password"
                    type={showPassword ? "text" : "password"}
                    variant="underline"
                    accent="violet"
                    size="lg"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    rightElement={
                      <button
                        type="button"
                        onClick={() => setShowPassword((p) => !p)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        className="p-1 text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors cursor-pointer"
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    }
                  />
                </PosterField>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-2">
                  <Button type="submit" variant="brutalist" size="lg">
                    Sign In
                    <ArrowRight className="h-4 w-4" />
                  </Button>

                  <button
                    type="button"
                    onClick={() => setMode("signup")}
                    className="text-xs font-bold uppercase tracking-wider text-zinc-500 hover:text-zinc-900 dark:hover:text-white border-b border-zinc-300 dark:border-zinc-800 pb-0.5 transition-colors cursor-pointer w-fit"
                  >
                    Need an account? Register
                  </button>
                </div>
              </form>
            )}
          </PosterFrame>
        )}
      </ComponentPreview>

      <ComponentPreview
        id="header-rules"
        title="Poster Header Rules"
        description="Pair heavy italic display typography with either a solid vertical slash or an inline horizontal accent rule."
        filename="poster-headers.tsx"
        code={HEADER_VARIANTS_CODE}
        minHeight={260}
      >
        <div className="w-full max-w-xl space-y-10">
          <PosterHeader
            accent="rose"
            rule="vertical"
            eyebrow="Vertical Rule"
            title={
              <>
                BASEMENT <span className="text-rose-600">LIVE</span>
              </>
            }
          />
          <PosterHeader
            accent="violet"
            rule="inline"
            eyebrow="Inline Rule"
            title="ECHO STATION"
          />
        </div>
      </ComponentPreview>
    </div>
  );
}
