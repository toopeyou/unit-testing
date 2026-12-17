import type { User } from "@/types/user";
const API_URL = "https://jsonplaceholder.typicode.com/users";

export async function getUsers(): Promise<User[]> {
  const response = await fetch(API_URL);
  if (!response.ok) throw new Error("Failed to fetch users");
  const data = await response.json();

  return data.map((user: { id: number; name: string;  email: string;
  }) => ({id: user.id,username: user.name,email: user.email,}));
}


