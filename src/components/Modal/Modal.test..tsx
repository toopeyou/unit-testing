
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Modal from "./Modal";

describe("Modal", () => {
  beforeEach(() => {document.body.style.overflow = "";});

  afterEach(() => {document.body.style.overflow = "";});

  it("does not render when closed", () => {
    render(
      <Modal isOpen={false}  title="Delete user?" onClose={jest.fn()} onConfirm={jest.fn()}>
        Are you sure?
      </Modal>
    );

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
 
  it("renders when open", () => {
    render(
      <Modal isOpen={true} title="Delete user?"  onClose={jest.fn()} onConfirm={jest.fn()}>
        Are you sure?
      </Modal>
    );

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByRole("heading", {
      name: "Delete user?"
    })).toBeInTheDocument();

    expect(screen.getByText("Are you sure?")).toBeInTheDocument();
  });

  it("has correct accessibility attributes", () => {
    render(
      <Modal
        isOpen={true}
        title="Delete user?"
        onClose={jest.fn()}
        onConfirm={jest.fn()}
      >
        Are you sure?
      </Modal>
    );

    const dialog = screen.getByRole("dialog");

    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(dialog).toHaveAttribute("aria-labelledby", "modal-title");
  });

  it("calls onClose when Cancel is clicked", async () => {
    const user = userEvent.setup();
    const onClose = jest.fn();

    render(
      <Modal isOpen={true}
        title="Delete user?"
        onClose={onClose}
        onConfirm={jest.fn()}
      >
        Are you sure?
      </Modal>
    );

    await user.click(screen.getByRole("button", {
      name: "Cancel"
    }));

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("calls onConfirm when Confirm is clicked", async () => {
    const user = userEvent.setup();
    const onConfirm = jest.fn();

    render(
      <Modal
        isOpen={true}
        title="Delete user?"
        onClose={jest.fn()}
        onConfirm={onConfirm}
      >
        Are you sure?
      </Modal>
    );

    await user.click(screen.getByRole("button", {
      name: "Confirm"
    }));

    expect(onConfirm).toHaveBeenCalledTimes(1);
  });

  it("closes when Escape is pressed", async () => {
    const user = userEvent.setup();
    const onClose = jest.fn();

    render(
      <Modal
        isOpen={true}
        title="Delete user?"
        onClose={onClose}
        onConfirm={jest.fn()}
      >
        Are you sure?
      </Modal>
    );

    await user.keyboard("{Escape}");

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("closes when clicking outside the modal", async () => {
    const user = userEvent.setup();
    const onClose = jest.fn();

    render(
      <Modal
        isOpen={true}
        title="Delete user?"
        onClose={onClose}
        onConfirm={jest.fn()}
      >
        Are you sure?
      </Modal>
    );

    const backdrop = screen.getByRole("dialog").parentElement!;

    await user.click(backdrop);

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("locks body scrolling while open", () => {
    render(
      <Modal
        isOpen={true}
        title="Delete user?"
        onClose={jest.fn()}
        onConfirm={jest.fn()}
      >
        Are you sure?
      </Modal>
    );

    expect(document.body.style.overflow).toBe("hidden");
  });

  it("focuses Cancel button when opened", () => {
    render(
      <Modal
        isOpen={true}
        title="Delete user?"
        onClose={jest.fn()}
        onConfirm={jest.fn()}
      >
        Are you sure?
      </Modal>
    );

    expect(screen.getByRole("button", {
      name: "Cancel"
    })).toHaveFocus();
  });

  it("traps focus when pressing Tab on the last button", async () => {
    const user = userEvent.setup();

    render(
      <Modal
        isOpen={true}
        title="Delete user?"
        onClose={jest.fn()}
        onConfirm={jest.fn()}
      >
        Are you sure?
      </Modal>
    );

    const cancelButton = screen.getByRole("button", {
      name: "Cancel"
    });

    const confirmButton = screen.getByRole("button", {
      name: "Confirm"
    });

    confirmButton.focus();

    await user.tab();

    expect(cancelButton).toHaveFocus();
  });
  it("does not close when clicking inside the modal", async () => {
    const user = userEvent.setup();
    const onClose = jest.fn();

    render(
      <Modal
        isOpen={true}
        title="Delete user?"
        onClose={onClose}
        onConfirm={jest.fn()}
      >
        Are you sure?
      </Modal>
    );

    await user.click(screen.getByRole("dialog"));

    expect(onClose).not.toHaveBeenCalled();
  });

  it("traps focus when pressing Shift+Tab on the first button", async () => {
    const user = userEvent.setup();
    render(
      <Modal
        isOpen={true}
        title="Delete user?"
        onClose={jest.fn()}
        onConfirm={jest.fn()}
      >
        Are you sure?
      </Modal>
    );

    const cancelButton = screen.getByRole("button", {
      name: "Cancel"
    });

    const confirmButton = screen.getByRole("button", {
      name: "Confirm"
    });

    cancelButton.focus();

    await user.tab({ shift: true });

    expect(confirmButton).toHaveFocus();
  });

  it("matches snapshot", () => {
    const { asFragment } = render(
      <Modal isOpen={true} title="Delete user?"onClose={jest.fn()} onConfirm={jest.fn()}>
        Are you sure?
      </Modal>
    );

    expect(asFragment()).toMatchSnapshot();
  });

});
