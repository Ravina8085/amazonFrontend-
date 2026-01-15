"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "../../hooks/useAuth";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Loader from "../../components/ui/Loader";

const RegisterPage = () => {
  const { register, loading, error } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandler = (e: React.FormEvent) => {
    e.preventDefault();
    register(name, email, password);
  };

  return (
    <div className="max-w-md mx-auto mt-20 border border-black p-6 rounded-md shadow-sm bg-white text-black">
      <h1 className="text-2xl font-semibold mb-4 text-black">
        Create account
      </h1>

      {error && (
        <p className="text-red-600 mb-3 text-sm font-medium">
          {error}
        </p>
      )}

      <form onSubmit={submitHandler} className="space-y-4">
        <Input
          label="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <Input
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <Input
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {loading ? (
          <Loader />
        ) : (
          <Button
            type="submit"
            className="w-full border border-black bg-black text-white hover:bg-gray-900 transition"
          >
            Create account
          </Button>
        )}
      </form>

      <div className="mt-6 border-t border-black pt-4">
        <p className="text-sm text-black">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-medium underline hover:text-gray-700"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
