const SORT_OPTIONS = {
  TITLE_ASC: "TITLE_ASC",
  RATING_DESC: "RATING_DESC",
  RELEASE_DATE_DESC: "RELEASE_DATE_DESC",
};

const DEFAULT_FILTERS = {
  query: "",
  platforms: [],
  genres: [],
  minimumRating: null,
  sortBy: SORT_OPTIONS.RATING_DESC,
};

module.exports = {
  SORT_OPTIONS,
  DEFAULT_FILTERS,
};
