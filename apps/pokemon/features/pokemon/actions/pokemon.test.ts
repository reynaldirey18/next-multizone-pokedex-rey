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
  addCustomPokemon,
  getCustomPokemons,
  deleteCustomPokemon,
} from "./pokemon";

describe("pokemon actions", () => {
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

  it("getCustomPokemons returns mapped list", async () => {
    mockSelect.mockResolvedValue({
      data: [
        {
          id: "1",
          name: "testmon",
          types: ["fire"],
          abilities: [],
          stats: [],
        },
      ],
      error: null,
    });

    const result = await getCustomPokemons();
    expect(result).toHaveLength(1);
    expect(result[0].isCustom).toBe(true);
    expect(mockFrom).toHaveBeenCalledWith("custom_pokemon");
  });

  it("addCustomPokemon inserts row", async () => {
    mockInsert.mockResolvedValue({ error: null });

    const result = await addCustomPokemon({
      name: "newmon",
      types: ["water"],
      abilities: ["swim"],
      stats: [{ stat: { name: "hp" }, base_stat: 50 }],
    });

    expect(result.name).toBe("newmon");
    expect(result.isCustom).toBe(true);
    expect(mockInsert).toHaveBeenCalled();
  });

  it("deleteCustomPokemon removes by id", async () => {
    mockEq.mockResolvedValue({ error: null });

    await deleteCustomPokemon("123");
    expect(mockFrom).toHaveBeenCalledWith("custom_pokemon");
    expect(mockDelete).toHaveBeenCalled();
    expect(mockEq).toHaveBeenCalledWith("id", "123");
  });
});
