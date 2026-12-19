"use client";

import { Lock, Mail } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import AuthPage from "@/components/auth/auth-page";
import TextField from "@/components/auth/text-field";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;

type SignupErrors = {
  name?: string;
  email?: string;
  password?: string;
};

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<SignupErrors>({});

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    // stop browser reloading the page on submit
    event.preventDefault();

    const newErrors: SignupErrors = {};
    if (!name.trim()) {
      newErrors.name = "Enter your business name";
    }
    if (!EMAIL_PATTERN.test(email)) {
      newErrors.email = "Enter a valid email address";
    }
    if (password.length < MIN_PASSWORD_LENGTH) {
      newErrors.password = `Use at least ${MIN_PASSWORD_LENGTH} characters`;
    }
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    // TODO: send name + email + password to backend once business signup endpoint exists
    router.push("/login");
  }

  return (
    <AuthPage subtitle="Business signup">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="flex w-full max-w-[400px] flex-col gap-10"
      >
        <div className="flex flex-col gap-5">
          <TextField
            label="Name"
            placeholder="Enter business name"
            autoComplete="organization"
            value={name}
            onChange={setName}
            error={errors.name}
          />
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
            autoComplete="new-password"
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
          Sign up
        </button>
        <p className="text-center text-sm">
          Already signed up?{" "}
          <Link href="/login" className="underline">
            Log in
          </Link>
        </p>
      </form>
    </AuthPage>
  );
}
