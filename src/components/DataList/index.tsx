"use client";

import type { User } from "@/types/user";

type DataListProps = {
  users: User[];
  onDelete: (user: User) => void;
};

export default function DataList({
  users,
  onDelete,
}: DataListProps) {
  return (
    <section className="w-full max-w-md rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900">
          Users
        </h2>

        <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
          {users.length} {users.length === 1 ? "user" : "users"}
        </span>
      </div>

      {users.length === 0 ? (
        <p className="py-8 text-center text-sm text-gray-500">
          No users found
        </p>
      ) : (
        <ul className="divide-y divide-gray-100">
          {users.map((user) => (
            <li
              key={user.id}
              className="flex items-center justify-between gap-3 py-3"
            >
              <div className="min-w-0">
                <p className="font-medium text-gray-900">
                  {user.username}
                </p>

                <p className="truncate text-sm text-gray-500">
                  {user.email}
                </p>
              </div>

              <button
                type="button"
                aria-label={`Delete ${user.username}`}
                onClick={() => onDelete(user)}
                className="shrink-0 rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
