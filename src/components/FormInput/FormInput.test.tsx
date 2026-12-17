import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import FormInput from "./FormInput";

describe("FormInput", () => {
  it("renders all form fields and submit button", () => {
    render(<FormInput onSubmit={jest.fn()} />);
    expect(screen.getByLabelText(/username/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /add user/i })    ).toBeInTheDocument();
  });


  it("shows an error when username is shorter than 3 characters", async () => {
    const user = userEvent.setup();
    render(<FormInput onSubmit={jest.fn()} />);
    await user.type(screen.getByLabelText(/username/i), "Al");
    await user.click(screen.getByRole("button", { name: /add user/i }));
    expect(screen.getByText("Username must be at least 3 characters")).toBeInTheDocument();
  });

  it("shows an error when email is invalid", async () => {
    const user = userEvent.setup();
    render(<FormInput onSubmit={jest.fn()} />);
    await user.type(screen.getByLabelText(/username/i), "Alex");
    await user.type(screen.getByLabelText(/email/i), "invalid-email");
    await user.click(screen.getByRole("button", { name: /add user/i }));
    expect(screen.getByText("Invalid email address")).toBeInTheDocument();
  });
  it("clears validation error when user changes the field", async () => {
    const user = userEvent.setup();
    render(<FormInput onSubmit={jest.fn()} />);
    await user.click(screen.getByRole("button", { name: /add user/i }));
    expect(screen.getByText("Username is required")).toBeInTheDocument();
    await user.type(screen.getByLabelText(/username/i), "Alex");
    expect(screen.queryByText("Username is required")).not.toBeInTheDocument();
  });

  it("submits valid form data", async () => {
    const user = userEvent.setup();
    const handleSubmit = jest.fn().mockResolvedValue(undefined);
    render(<FormInput onSubmit={handleSubmit} />);
    await user.type(screen.getByLabelText(/username/i), "Alex");
    await user.type(screen.getByLabelText(/email/i), "alex@example.com");
    await user.click(screen.getByRole("button", { name: /add user/i }));
    expect(await screen.findByText("User added successfully!")).toBeInTheDocument();
    expect(handleSubmit).toHaveBeenCalledWith({username: "Alex", email: "alex@example.com",});
  });

  it("shows an error when submission fails", async () => {
    const user = userEvent.setup();

    const handleSubmit = jest.fn().mockRejectedValue(
      new Error("API Error")
    );

    render(<FormInput onSubmit={handleSubmit} />);

    await user.type(screen.getByLabelText(/username/i), "Alex");
    await user.type(screen.getByLabelText(/email/i), "alex@example.com");

    await user.click(screen.getByRole("button", { name: /add user/i }));

    expect(
      await screen.findByText("Something went wrong. Please try again.")
    ).toBeInTheDocument();
  });

  it("marks invalid fields with accessibility attributes", async () => {
    const user = userEvent.setup();

    render(<FormInput onSubmit={jest.fn()} />);

    const username = screen.getByLabelText(/username/i);

    await user.click(screen.getByRole("button", { name: /add user/i }));

    expect(username).toHaveAttribute("aria-invalid", "true");
    expect(username).toHaveAttribute("aria-describedby", "username-error");
  });

  it("shows required errors for empty fields", async () => {
    const user = userEvent.setup();

    render(<FormInput onSubmit={jest.fn()} />);

    await user.click(
      screen.getByRole("button", { name: /add user/i })
    );

    expect(screen.getByText("Username is required"))
      .toBeInTheDocument();

    expect(screen.getByText("Email is required"))
      .toBeInTheDocument();
  });

  it("trims whitespace before submission", async () => {
    const user = userEvent.setup();
    const onSubmit = jest.fn().mockResolvedValue(undefined);

    render(<FormInput onSubmit={onSubmit} />);

    await user.type(screen.getByLabelText(/username/i), "  Alex  ");
    await user.type(screen.getByLabelText(/email/i), " alex@example.com ");

    await user.click(
      screen.getByRole("button", { name: /add user/i })
    );

    expect(onSubmit).toHaveBeenCalledWith({
      username: "Alex",
      email: "alex@example.com",
    });
  });

  it("disables submit button while submitting", async () => {
    const user = userEvent.setup();

    let resolveSubmit!: () => void;

    const onSubmit = jest.fn(
      () => new Promise<void>((resolve) => {
        resolveSubmit = resolve;
      })
    );

    render(<FormInput onSubmit={onSubmit} />);
    await user.type(screen.getByLabelText(/username/i), "Alex");
    await user.type(screen.getByLabelText(/email/i), "alex@example.com");
    await user.click(screen.getByRole("button", { name: /add user/i }));
    expect(screen.getByRole("button", {  name: /adding/i })).toBeDisabled();
    resolveSubmit();
    expect(await screen.findByText("User added successfully!")).toBeInTheDocument();
  });

  it("does not submit invalid data", async () => {
    const user = userEvent.setup();
    const onSubmit = jest.fn();
    render(<FormInput onSubmit={onSubmit} />);
    await user.type(screen.getByLabelText(/username/i), "Al");
    await user.type(screen.getByLabelText(/email/i), "invalid");
    await user.click(screen.getByRole("button", { name: /add user/i }));

    expect(onSubmit).not.toHaveBeenCalled();
  });

}); 
