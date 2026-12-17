import { getUsers } from "./users";
describe("getUsers", () => {
  const originalFetch = global.fetch;
  afterEach(() => {
    if (originalFetch) global.fetch = originalFetch;
    else Reflect.deleteProperty(global, "fetch");
    jest.restoreAllMocks();
  });

  it("fetches users and maps API response correctly", async () => {
    const mockResponse = [{id: 1, name: "Alex Johnson", email: "alex@example.com", },]
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => mockResponse,
    } as Response);
    const result = await getUsers();
    expect(global.fetch).toHaveBeenCalledWith("https://jsonplaceholder.typicode.com/users");

    expect(result).toEqual([
      {
        id: 1,
        username: "Alex Johnson",
        email: "alex@example.com",
      },
    ]);
  });

  it("throws error when API request fails", async () => {
    global.fetch = jest.fn().mockResolvedValue({ok: false,json: async () => [],} as Response);
    await expect(getUsers()).rejects.toThrow("Failed to fetch users");
  });
  it("throws error when network request fails", async () => {
    global.fetch = jest.fn().mockRejectedValue(new Error("Network error"));
    await expect(getUsers()).rejects.toThrow("Network error");
  });
});
