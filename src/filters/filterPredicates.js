function normalizeText(value) {
  return String(value || "")
    .trim()
    .toLowerCase();
}

function matchesQuery(game, query) {
  const normalizedQuery = normalizeText(query);

  if (!normalizedQuery) {
    return true;
  }

  return normalizeText(game.title).includes(normalizedQuery);
}

function matchesPlatform(game, selectedPlatforms) {
  if (!selectedPlatforms || selectedPlatforms.length === 0) {
    return true;
  }

  return game.platforms.some((platform) => selectedPlatforms.includes(platform));
}

function matchesGenre(game, selectedGenres) {
  if (!selectedGenres || selectedGenres.length === 0) {
    return true;
  }

  return selectedGenres.includes(game.genre);
}

function matchesMinimumRating(game, minimumRating) {
  if (minimumRating === null || minimumRating === undefined) {
    return true;
  }

  return game.userRating >= minimumRating;
}

module.exports = {
  matchesQuery,
  matchesPlatform,
  matchesGenre,
  matchesMinimumRating,
  normalizeText,
};
