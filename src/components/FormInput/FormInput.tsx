"use client";
import { useState } from "react";
type FormData = {
  username: string;
  email: string;
};
type FormErrors = {
  username?: string;
  email?: string;
};
type FormInputProps = {
  onSubmit: (data: FormData) => Promise<void>;
};
export default function FormInput({ onSubmit }: FormInputProps) {
  const [formData, setFormData] = useState<FormData>({
    username: "",
    email: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const validate = (): FormErrors => {
    const newErrors: FormErrors = {};

    const username = formData.username.trim();
    const email = formData.email.trim();

    if (!username) {
      newErrors.username = "Username is required";
    } else if (username.length < 3) {
      newErrors.username = "Username must be at least 3 characters";
    }

    if (!email) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Invalid email address";
    }

    return newErrors;
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [field]: undefined,
    }));

    setSuccess(false);
    setSubmitError("");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setLoading(true);
    setSubmitError("");

    try {
      await onSubmit({
        username: formData.username.trim(),
        email: formData.email.trim(),
      });

      setSuccess(true);
      setFormData({
        username: "",
        email: "",
      });
    } catch {
      setSubmitError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md space-y-5 rounded-xl border border-gray-200 bg-white p-6 shadow-sm"noValidate>
      <div>
        <h2 className="text-xl font-semibold text-gray-900">Add User</h2>
        <p className="mt-1 text-sm text-gray-500">Enter user information below.</p>
      </div>
      <div className="space-y-2">
        <label htmlFor="username" className="block text-sm font-medium text-gray-700">
          Username
        </label>
        <input id="username" type="text" value={formData.username}
          onChange={(e) => handleChange("username", e.target.value)} aria-invalid={!!errors.username} aria-describedby={errors.username ? "username-error" : undefined}
          placeholder="Enter username"
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />

        {errors.username && (
          <p id="username-error" role="alert" className="text-sm text-red-600">
            {errors.username}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <label  htmlFor="email" className="block text-sm font-medium text-gray-700">
          Email
        </label>

        <input id="email" type="email" value={formData.email} onChange={(e) => handleChange("email", e.target.value)} aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
          placeholder="Enter email"
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />

        {errors.email && (
          <p id="email-error" role="alert" className="text-sm text-red-600">
            {errors.email}
          </p>
        )}
      </div>

      {submitError && (
        <p role="alert" className="text-sm text-red-600">
          {submitError}
        </p>
      )}

      {success && (
        <p role="status" className="text-sm text-green-600">
          User added successfully!
        </p>
      )}

      <button type="submit" disabled={loading}
        className="w-full rounded-lg bg-blue-600 px-4 py-2.5 font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? "Adding..." : "Add User"}
      </button>
    </form>
  );
}
