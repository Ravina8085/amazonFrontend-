"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "../../hooks/useAuth";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Loader from "../../components/ui/Loader";

const LoginPage = () => {
  const { login, loading, error } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandler = (e: React.FormEvent) => {
    e.preventDefault();
    login(email, password);
  };

  return (
    <div className="max-w-md mx-auto mt-20 border border-black p-6 rounded-md shadow-sm bg-white text-black">
      <h1 className="text-2xl font-semibold mb-4 text-black">
        Sign in
      </h1>

      {error && (
        <p className="text-red-600 mb-3 text-sm font-medium">
          {error}
        </p>
      )}

      <form onSubmit={submitHandler} className="space-y-4">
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
            Sign In
          </Button>
        )}
      </form>

      <div className="mt-6 border-t border-black pt-4">
        <p className="text-sm text-black">
          New to Amazon?{" "}
          <Link
            href="/register"
            className="font-medium underline hover:text-gray-700"
          >
            Create your account
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
