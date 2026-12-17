import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import DataList from "./DataList";
import type { User } from "@/types/user";

const mockUsers: User[] = [
  {
    id: 1,
    username: "Alex Johnson",
    email: "alex@example.com",
  },
  {
    id: 2,
    username: "Michael Smith",
    email: "michael@example.com",
  },
];

describe("DataList", () => {
  it("renders users", () => {
    render(
      <DataList users={mockUsers} onDelete={jest.fn()} />
    );

    expect(screen.getByText("Alex Johnson")).toBeInTheDocument();
    expect(screen.getByText("Michael Smith")).toBeInTheDocument();
    expect(screen.getByText("2 users")).toBeInTheDocument();
  });

  it("shows empty state", () => {
    render(
      <DataList users={[]} onDelete={jest.fn()} />
    );

    expect(screen.getByText("No users found")).toBeInTheDocument();
    expect(screen.getByText("0 users")).toBeInTheDocument();
  });

  it("displays user email", () => {
    render(
      <DataList users={mockUsers} onDelete={jest.fn()} />
    );

    expect(screen.getByText("alex@example.com")).toBeInTheDocument();
  });

  it("calls onDelete when delete button is clicked", async () => {
    const user = userEvent.setup();
    const onDelete = jest.fn();

    render(
      <DataList users={mockUsers} onDelete={onDelete} />
    );

    await user.click(
      screen.getByRole("button", { name: "Delete Alex Johnson" })
    );

    expect(onDelete).toHaveBeenCalledWith(mockUsers[0]);
  });

  it("displays singular user count", () => {
    render(
      <DataList
        users={[mockUsers[0]]}
        onDelete={jest.fn()}
      />
    );

    expect(screen.getByText("1 user")).toBeInTheDocument();
  });
});