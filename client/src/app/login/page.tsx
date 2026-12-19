"use client";

import { Lock, Mail } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import AuthPage from "@/components/auth/auth-page";
import TextField from "@/components/auth/text-field";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type LoginErrors = {
  email?: string;
  password?: string;
};

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<LoginErrors>({});

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    // stop browser reloading the page on submit
    event.preventDefault();

    const newErrors: LoginErrors = {};
    if (!EMAIL_PATTERN.test(email)) {
      newErrors.email = "Enter a valid email address";
    }
    if (!password) {
      newErrors.password = "Enter your password";
    }
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    // TODO: send email + password to backend once business login endpoint exists
    router.push("/keypad");
  }

  return (
    <AuthPage subtitle="Business login">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="flex w-full max-w-[400px] flex-col gap-10"
      >
        <div className="flex flex-col gap-5">
          <TextField
            label="Email Address"
            type="email"
            placeholder="Enter email"
            autoComplete="email"
            icon={Mail}
            value={email}
            onChange={setEmail}
            error={errors.email}
          />
          <TextField
            label="Password"
            type="password"
            placeholder="Enter password"
            autoComplete="current-password"
            icon={Lock}
            value={password}
            onChange={setPassword}
            error={errors.password}
          />
        </div>
        <button
          type="submit"
          className="h-12 rounded-full bg-neutral-700 text-white hover:bg-neutral-600 active:bg-neutral-800"
        >
          Log in
        </button>
        <p className="text-center text-sm">
          New business?{" "}
          <Link href="/signup" className="underline">
            Sign up
          </Link>
        </p>
      </form>
    </AuthPage>
  );
}
