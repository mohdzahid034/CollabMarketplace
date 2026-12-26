
import { useState } from "react";
import { useAuth } from "../hooks/useAuth";

export default function AuthTest() {
  const { user, token, isAuthenticated, isLoading, login, logout } =
    useAuth();

  const [testToken, setTestToken] = useState("");

  const simulateLogin = () => {
    if (!testToken.trim()) return;

    login(
      {
        id: "6b159f2ef3d6a636f40d1cfa",
        role: "brand",
      },
      testToken.trim()
    );
  };

  if (isLoading) {
    return <p>Restoring session...</p>;
  }

  return (
    <div className="mx-auto max-w-xl space-y-4 p-8">
      <h1 className="text-2xl font-bold">Authentication Test</h1>

      <p>
        Status: {isAuthenticated ? "Authenticated" : "Not authenticated"}
      </p>

      <p>User ID: {user?.id ?? "None"}</p>
      <p>Role: {user?.role ?? "None"}</p>
      <p>Token stored: {token ? "Yes" : "No"}</p>

      <textarea
        className="w-full rounded border p-3"
        placeholder="Paste access token from Postman"
        value={testToken}
        onChange={(event) => setTestToken(event.target.value)}
      />

      <button
        className="rounded bg-blue-600 px-4 py-2 text-white"
        onClick={simulateLogin}
      >
        Simulate Login
      </button>

      <button
        className="rounded bg-red-600 px-4 py-2 text-white"
        onClick={logout}
      >
        Logout
      </button>
    </div>
  );
}
