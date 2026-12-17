"use client";

import { useState } from "react";
import FormInput from "@/components/FormInput/FormInput";
import DataList from "@/components/DataList";
import Modal from "@/components/Modal/Modal";
import type { User } from "@/types/user";

export default function Home() {
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddUser = async (data: {
    username: string;
    email: string;
  }) => {
    const newUser: User = {
      id: Date.now(),
      username: data.username,
      email: data.email,
    };

    setUsers((prev) => [...prev, newUser]);
  };

  const handleDeleteClick = (user: User) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  const handleConfirmDelete = () => {
    if (!selectedUser) return;

    setUsers((prev) =>
      prev.filter((user) => user.id !== selectedUser.id)
    );

    setSelectedUser(null);
    setIsModalOpen(false);
  };

  const handleCloseModal = () => {
    setSelectedUser(null);
    setIsModalOpen(false);
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 bg-gray-50 p-6">
      <FormInput onSubmit={handleAddUser} />

      <DataList
        users={users}
        onDelete={handleDeleteClick}
      />

      <Modal
        isOpen={isModalOpen}
        title="Delete user?"
        onClose={handleCloseModal}
        onConfirm={handleConfirmDelete}
      >
        Are you sure you want to delete{" "}
        <strong>{selectedUser?.username}</strong>?
        This action cannot be undone.
      </Modal>
    </main>
  );
}
