
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Home from "./page";

describe("Home Page", () => {
  it("renders the main components", () => {
    render(<Home />);
    expect(
      screen.getByRole("heading", { name: "Add User" })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { name: "Users" })
    ).toBeInTheDocument();

    expect(
      screen.getByText("No users found")
    ).toBeInTheDocument();
  });

  it("adds a new user to the list", async () => {
    const user = userEvent.setup();
    render(<Home />);
    await user.type(
      screen.getByLabelText(/username/i),
      "Alex"
    );

    await user.type(
      screen.getByLabelText(/email/i),
      "alex@example.com"
    );

    await user.click(
      screen.getByRole("button", { name: /add user/i })
    );

    expect(
      await screen.findByText("User added successfully!")
    ).toBeInTheDocument();

    expect(screen.getByText("Alex")).toBeInTheDocument();
    expect(screen.getByText("alex@example.com")).toBeInTheDocument();
    expect(screen.getByText("1 user")).toBeInTheDocument();
  });

  it("opens and closes the delete confirmation modal", async () => {
    const user = userEvent.setup();

    render(<Home />);

    await user.type(
      screen.getByLabelText(/username/i),
      "Alex"
    );

    await user.type(
      screen.getByLabelText(/email/i),
      "alex@example.com"
    );

    await user.click(
      screen.getByRole("button", { name: /add user/i })
    );

    await screen.findByText("Alex");

    await user.click(
      screen.getByRole("button", { name: "Delete Alex" })
    );

    expect(screen.getByRole("dialog")).toBeInTheDocument();

    expect(
      screen.getByText(/are you sure you want to delete/i)
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: "Cancel" })
    );

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    expect(screen.getByText("Alex")).toBeInTheDocument();
  });

  it("deletes user after confirmation", async () => {
    const user = userEvent.setup();

    render(<Home />);

    await user.type(
      screen.getByLabelText(/username/i),
      "Alex"
    );

    await user.type(
      screen.getByLabelText(/email/i),
      "alex@example.com"
    );

    await user.click(
      screen.getByRole("button", { name: /add user/i })
    );

    await screen.findByText("Alex");

    await user.click(
      screen.getByRole("button", { name: "Delete Alex" })
    );

    await user.click(
      screen.getByRole("button", { name: "Confirm" })
    );

    expect(screen.queryByText("Alex")).not.toBeInTheDocument();

    expect(screen.getByText("No users found")).toBeInTheDocument();

    expect(screen.getByText("0 users")).toBeInTheDocument();
  });
});
