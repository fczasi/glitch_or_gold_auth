const test = require("node:test");
const assert = require("node:assert/strict");

const { filterGames, SORT_OPTIONS } = require("../../src/filters");

const games = [
  {
    id: "game-001",
    title: "Cyberpunk 2077",
    platforms: ["PC", "PS5", "Xbox"],
    genre: "RPG",
    userRating: 8.8,
    releaseDate: "2020-12-10",
  },
  {
    id: "game-002",
    title: "Baldur's Gate 3",
    platforms: ["PC", "PS5"],
    genre: "RPG",
    userRating: 9.4,
    releaseDate: "2023-08-03",
  },
  {
    id: "game-003",
    title: "Forza Horizon 6",
    platforms: ["PC", "Xbox"],
    genre: "Racing",
    userRating: 8.1,
    releaseDate: "2026-10-15",
  },
  {
    id: "game-004",
    title: "Expedition 33",
    platforms: ["PC", "PS5", "Xbox"],
    genre: "RPG",
    userRating: 9.0,
    releaseDate: "2025-04-24",
  },
];

test("filtrowanie zwraca gry zgodne z tytułem, platformą, gatunkiem i minimalną oceną", () => {
  const result = filterGames(games, {
    query: "gate",
    platforms: ["PC"],
    genres: ["RPG"],
    minimumRating: 9,
  });

  assert.deepEqual(
    result.map((game) => game.title),
    ["Baldur's Gate 3"]
  );
});

test("filtrowanie po platformie zwraca tylko gry dostępne na wybranej platformie", () => {
  const result = filterGames(games, {
    platforms: ["Xbox"],
    sortBy: SORT_OPTIONS.TITLE_ASC,
  });

  assert.deepEqual(
    result.map((game) => game.title),
    ["Cyberpunk 2077", "Expedition 33", "Forza Horizon 6"]
  );
});

test("domyślne sortowanie ustawia najwyżej ocenione gry na początku listy", () => {
  const result = filterGames(games);

  assert.deepEqual(
    result.map((game) => game.title),
    ["Baldur's Gate 3", "Expedition 33", "Cyberpunk 2077", "Forza Horizon 6"]
  );
});

test("sortowanie po dacie premiery zwraca najnowsze gry na początku", () => {
  const result = filterGames(games, {
    sortBy: SORT_OPTIONS.RELEASE_DATE_DESC,
  });

  assert.deepEqual(
    result.map((game) => game.title),
    ["Forza Horizon 6", "Expedition 33", "Baldur's Gate 3", "Cyberpunk 2077"]
  );
});
