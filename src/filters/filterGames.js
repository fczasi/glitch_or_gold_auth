const { DEFAULT_FILTERS } = require("./filterConfig");
const {
  matchesQuery,
  matchesPlatform,
  matchesGenre,
  matchesMinimumRating,
} = require("./filterPredicates");
const { sortGames } = require("./sortGames");

function mergeFilters(filters) {
  return {
    ...DEFAULT_FILTERS,
    ...filters,
  };
}

function filterGames(games, filters = {}) {
  const activeFilters = mergeFilters(filters);

  const filteredGames = games.filter(
    (game) =>
      matchesQuery(game, activeFilters.query) &&
      matchesPlatform(game, activeFilters.platforms) &&
      matchesGenre(game, activeFilters.genres) &&
      matchesMinimumRating(game, activeFilters.minimumRating)
  );

  return sortGames(filteredGames, activeFilters.sortBy);
}

module.exports = {
  filterGames,
};
