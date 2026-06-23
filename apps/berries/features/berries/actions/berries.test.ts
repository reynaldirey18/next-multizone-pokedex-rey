import { describe, it, expect, vi, beforeEach } from "vitest";

const mockFrom = vi.fn();
const mockSelect = vi.fn();
const mockInsert = vi.fn();
const mockDelete = vi.fn();
const mockEq = vi.fn();

vi.mock("@repo/shared/lib/supabase", () => ({
  getSupabase: () => ({
    from: mockFrom,
  }),
}));

vi.mock("next/cache", () => ({
  revalidatePath: vi.fn(),
}));

import {
  addCustomBerry,
  getCustomBerries,
  deleteCustomBerry,
} from "./berries";

describe("berries actions", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockFrom.mockReturnValue({
      select: mockSelect,
      insert: mockInsert,
      delete: mockDelete,
    });
    mockSelect.mockReturnValue({ eq: mockEq });
    mockDelete.mockReturnValue({ eq: mockEq });
  });

  it("getCustomBerries returns mapped list", async () => {
    mockSelect.mockResolvedValue({
      data: [
        {
          id: "1",
          name: "testberry",
          firmness: "soft",
          flavors: [],
          natural_gift_type: "fire",
          smoothness: 50,
        },
      ],
      error: null,
    });

    const result = await getCustomBerries();
    expect(result).toHaveLength(1);
    expect(result[0].isCustom).toBe(true);
    expect(mockFrom).toHaveBeenCalledWith("custom_berries");
  });

  it("addCustomBerry inserts row", async () => {
    mockInsert.mockResolvedValue({ error: null });

    const result = await addCustomBerry({
      name: "newberry",
      firmness: "hard",
      flavors: [{ potency: 10, flavor: { name: "spicy" } }],
      natural_gift_type: "water",
      smoothness: 30,
    });

    expect(result.name).toBe("newberry");
    expect(result.isCustom).toBe(true);
    expect(mockInsert).toHaveBeenCalled();
  });

  it("deleteCustomBerry removes by id", async () => {
    mockEq.mockResolvedValue({ error: null });

    await deleteCustomBerry("456");
    expect(mockFrom).toHaveBeenCalledWith("custom_berries");
    expect(mockDelete).toHaveBeenCalled();
    expect(mockEq).toHaveBeenCalledWith("id", "456");
  });
});
