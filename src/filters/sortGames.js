const { SORT_OPTIONS } = require("./filterConfig");
const { normalizeText } = require("./filterPredicates");

function sortGames(games, sortBy) {
  const sortedGames = [...games];

  switch (sortBy) {
    case SORT_OPTIONS.TITLE_ASC:
      return sortedGames.sort((firstGame, secondGame) =>
        normalizeText(firstGame.title).localeCompare(normalizeText(secondGame.title))
      );

    case SORT_OPTIONS.RELEASE_DATE_DESC:
      return sortedGames.sort(
        (firstGame, secondGame) =>
          new Date(secondGame.releaseDate) - new Date(firstGame.releaseDate)
      );

    case SORT_OPTIONS.RATING_DESC:
    default:
      return sortedGames.sort(
        (firstGame, secondGame) => secondGame.userRating - firstGame.userRating
      );
  }
}

module.exports = {
  sortGames,
};
