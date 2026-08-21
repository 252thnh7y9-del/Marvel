/**
 * Marvel Cinematic Universe releases in order, grouped by Saga and Phase.
 *
 * type    film | series | animated | special | short
 * rating  IMDb audience score, or null when there isn't a verified one
 * imdb    IMDb title id; `search` instead for titles without a confirmed id
 * key     storage key override -- needed only where two entries (e.g. two
 *         seasons of one show) share a single IMDb title id
 */
const RATINGS_SNAPSHOT = "IMDb audience ratings — snapshot, subject to change";

const TYPE_LABELS = {
  film: "Film",
  series: "Series",
  animated: "Animated",
  special: "Special",
  short: "Short"
};

const MCU = [
  {
    saga: "The Infinity Saga",
    phase: "Phase One",
    tagline: "Assembling the Avengers",
    movies: [
      { title: "Iron Man", year: 2008, rating: 7.9, imdb: "tt0371746", type: "film" },
      { title: "The Incredible Hulk", year: 2008, rating: 6.6, imdb: "tt0800080", type: "film" },
      { title: "Iron Man 2", year: 2010, rating: 6.9, imdb: "tt1228705", type: "film" },
      { title: "Marvel One-Shot: The Consultant", year: 2011, rating: 6.3, imdb: "tt2011118", type: "short" },
      { title: "Thor", year: 2011, rating: 6.8, imdb: "tt0800369", type: "film" },
      { title: "Marvel One-Shot: A Funny Thing Happened on the Way to Thor's Hammer", year: 2011, rating: 7.1, imdb: "tt2011109", type: "short" },
      { title: "Captain America: The First Avenger", year: 2011, rating: 6.9, imdb: "tt0458339", type: "film" },
      { title: "The Avengers", year: 2012, rating: 8.0, imdb: "tt0848228", type: "film" }
    ]
  },
  {
    saga: "The Infinity Saga",
    phase: "Phase Two",
    tagline: "Heroes on their own",
    movies: [
      { title: "Marvel One-Shot: Item 47", year: 2012, rating: 6.6, imdb: "tt2247732", type: "short" },
      { title: "Iron Man 3", year: 2013, rating: 7.1, imdb: "tt1300854", type: "film" },
      { title: "Marvel One-Shot: Agent Carter", year: 2013, rating: 7.4, imdb: "tt3067038", type: "short" },
      { title: "Thor: The Dark World", year: 2013, rating: 6.8, imdb: "tt1981115", type: "film" },
      { title: "Marvel One-Shot: All Hail the King", year: 2014, rating: 7.2, imdb: "tt3438640", type: "short" },
      { title: "Captain America: The Winter Soldier", year: 2014, rating: 7.7, imdb: "tt1843866", type: "film" },
      { title: "Guardians of the Galaxy", year: 2014, rating: 8.0, imdb: "tt2015381", type: "film" },
      { title: "Avengers: Age of Ultron", year: 2015, rating: 7.3, imdb: "tt2395427", type: "film" },
      { title: "Ant-Man", year: 2015, rating: 7.3, imdb: "tt0478970", type: "film" }
    ]
  },
  {
    saga: "The Infinity Saga",
    phase: "Phase Three",
    tagline: "Everything has been leading to this",
    movies: [
      { title: "Captain America: Civil War", year: 2016, rating: 7.8, imdb: "tt3498820", type: "film" },
      { title: "Doctor Strange", year: 2016, rating: 7.5, imdb: "tt1211837", type: "film" },
      { title: "Guardians of the Galaxy Vol. 2", year: 2017, rating: 7.6, imdb: "tt3896198", type: "film" },
      { title: "Spider-Man: Homecoming", year: 2017, rating: 7.4, imdb: "tt2250912", type: "film" },
      { title: "Thor: Ragnarok", year: 2017, rating: 7.9, imdb: "tt3501632", type: "film" },
      { title: "Black Panther", year: 2018, rating: 7.3, imdb: "tt1825683", type: "film" },
      { title: "Avengers: Infinity War", year: 2018, rating: 8.4, imdb: "tt4154756", type: "film" },
      { title: "Ant-Man and the Wasp", year: 2018, rating: 7.0, imdb: "tt5095030", type: "film" },
      { title: "Captain Marvel", year: 2019, rating: 6.8, imdb: "tt4154664", type: "film" },
      { title: "Avengers: Endgame", year: 2019, rating: 8.4, imdb: "tt4154796", type: "film" },
      { title: "Spider-Man: Far From Home", year: 2019, rating: 7.4, imdb: "tt6320628", type: "film" }
    ]
  },
  {
    saga: "The Multiverse Saga",
    phase: "Phase Four",
    tagline: "The multiverse cracks open",
    movies: [
      { title: "WandaVision", year: 2021, rating: 7.9, imdb: "tt9140560", type: "series" },
      { title: "The Falcon and the Winter Soldier", year: 2021, rating: 7.1, imdb: "tt9208876", type: "series" },
      { title: "Loki", season: "Season 1", year: 2021, rating: 8.2, imdb: "tt9140554", key: "tt9140554-s1", type: "series" },
      { title: "Black Widow", year: 2021, rating: 6.7, imdb: "tt3480822", type: "film" },
      { title: "What If...?", season: "Season 1", year: 2021, rating: 7.3, imdb: "tt10168312", key: "tt10168312-s1", type: "animated" },
      { title: "Shang-Chi and the Legend of the Ten Rings", year: 2021, rating: 7.4, imdb: "tt9376612", type: "film" },
      { title: "Eternals", year: 2021, rating: 6.3, imdb: "tt9032400", type: "film" },
      { title: "Hawkeye", year: 2021, rating: 7.4, imdb: "tt10160804", type: "series" },
      { title: "Spider-Man: No Way Home", year: 2021, rating: 8.2, imdb: "tt10872600", type: "film" },
      { title: "Moon Knight", year: 2022, rating: 7.3, imdb: "tt10234724", type: "series" },
      { title: "Doctor Strange in the Multiverse of Madness", year: 2022, rating: 6.9, imdb: "tt9419884", type: "film" },
      { title: "Ms. Marvel", year: 2022, rating: 6.2, imdb: "tt10857164", type: "series" },
      { title: "Thor: Love and Thunder", year: 2022, rating: 6.2, imdb: "tt10648342", type: "film" },
      { title: "I Am Groot", year: 2022, rating: 6.7, imdb: "tt13623148", type: "short" },
      { title: "She-Hulk: Attorney at Law", year: 2022, rating: 5.2, imdb: "tt10857160", type: "series" },
      { title: "Werewolf by Night", year: 2022, rating: 7.1, imdb: "tt15318872", type: "special" },
      { title: "Black Panther: Wakanda Forever", year: 2022, rating: 6.7, imdb: "tt9114286", type: "film" },
      { title: "The Guardians of the Galaxy Holiday Special", year: 2022, rating: 6.9, imdb: "tt13623136", type: "special" }
    ]
  },
  {
    saga: "The Multiverse Saga",
    phase: "Phase Five",
    tagline: "New teams, old grudges",
    movies: [
      { title: "Ant-Man and the Wasp: Quantumania", year: 2023, rating: 6.1, imdb: "tt10954600", type: "film" },
      { title: "Guardians of the Galaxy Vol. 3", year: 2023, rating: 7.9, imdb: "tt6791350", type: "film" },
      { title: "Secret Invasion", year: 2023, rating: 5.8, imdb: "tt13157618", type: "series" },
      { title: "Loki", season: "Season 2", year: 2023, rating: 8.2, imdb: "tt9140554", key: "tt9140554-s2", type: "series" },
      { title: "The Marvels", year: 2023, rating: 5.5, imdb: "tt10676048", type: "film" },
      { title: "What If...?", season: "Season 2", year: 2023, rating: 7.3, imdb: "tt10168312", key: "tt10168312-s2", type: "animated" },
      { title: "Echo", year: 2024, rating: 5.9, imdb: "tt13966962", type: "series" },
      { title: "X-Men '97", year: 2024, rating: 8.7, imdb: "tt16026746", type: "animated" },
      { title: "Deadpool & Wolverine", year: 2024, rating: 7.6, imdb: "tt6263850", type: "film" },
      { title: "Agatha All Along", year: 2024, rating: 7.2, imdb: "tt15571732", type: "series" },
      { title: "What If...?", season: "Season 3", year: 2024, rating: 7.3, imdb: "tt10168312", key: "tt10168312-s3", type: "animated" },
      { title: "Your Friendly Neighborhood Spider-Man", year: 2025, rating: 7.5, imdb: "tt16027074", type: "animated" },
      { title: "Captain America: Brave New World", year: 2025, rating: 5.6, imdb: "tt14513804", type: "film" },
      { title: "Daredevil: Born Again", season: "Season 1", year: 2025, rating: null, imdb: "tt18923754", key: "tt18923754-s1", type: "series" },
      { title: "Thunderbolts*", year: 2025, rating: 7.1, imdb: "tt20969586", type: "film" },
      { title: "Ironheart", year: 2025, rating: 4.5, imdb: "tt13623126", type: "series" },
      { title: "Eyes of Wakanda", year: 2025, rating: 6.2, imdb: "tt13968252", type: "animated" },
      { title: "Marvel Zombies", year: 2025, rating: 7.0, imdb: "tt16027014", type: "animated" }
    ]
  },
  {
    saga: "The Multiverse Saga",
    phase: "Phase Six",
    tagline: "It all ends here",
    movies: [
      { title: "The Fantastic Four: First Steps", year: 2025, rating: 6.8, imdb: "tt10676052", type: "film" },
      { title: "Wonder Man", year: 2026, rating: 7.5, imdb: "tt21066182", type: "series" },
      { title: "Vision Quest", year: 2026, rating: null, imdb: "tt23112594", type: "series" },
      { title: "Daredevil: Born Again", season: "Season 2", year: 2026, rating: null, imdb: "tt18923754", key: "tt18923754-s2", type: "series" },
      { title: "Spider-Man: Brand New Day", year: 2026, rating: null, search: "Spider-Man Brand New Day", type: "film", upcoming: true },
      { title: "Avengers: Doomsday", year: 2026, rating: null, search: "Avengers Doomsday", type: "film", upcoming: true },
      { title: "Avengers: Secret Wars", year: 2027, rating: null, search: "Avengers Secret Wars", type: "film", upcoming: true }
    ]
  }
];
