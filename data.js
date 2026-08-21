/**
 * MCU theatrical releases in official release order, grouped by Saga + Phase.
 * `rating` is the IMDb audience score snapshot (see RATINGS_SNAPSHOT below).
 * Unreleased films use rating: null and link to an IMDb search.
 */
const RATINGS_SNAPSHOT = "IMDb audience ratings — snapshot, subject to change";

const MCU = [
  {
    saga: "The Infinity Saga",
    phase: "Phase One",
    tagline: "Assembling the Avengers",
    movies: [
      { title: "Iron Man", year: 2008, rating: 7.9, imdb: "tt0371746" },
      { title: "The Incredible Hulk", year: 2008, rating: 6.6, imdb: "tt0800080" },
      { title: "Iron Man 2", year: 2010, rating: 6.9, imdb: "tt1228705" },
      { title: "Thor", year: 2011, rating: 6.8, imdb: "tt0800369" },
      { title: "Captain America: The First Avenger", year: 2011, rating: 6.9, imdb: "tt0458339" },
      { title: "The Avengers", year: 2012, rating: 8.0, imdb: "tt0848228" }
    ]
  },
  {
    saga: "The Infinity Saga",
    phase: "Phase Two",
    tagline: "Heroes on their own",
    movies: [
      { title: "Iron Man 3", year: 2013, rating: 7.1, imdb: "tt1300854" },
      { title: "Thor: The Dark World", year: 2013, rating: 6.8, imdb: "tt1981115" },
      { title: "Captain America: The Winter Soldier", year: 2014, rating: 7.7, imdb: "tt1843866" },
      { title: "Guardians of the Galaxy", year: 2014, rating: 8.0, imdb: "tt2015381" },
      { title: "Avengers: Age of Ultron", year: 2015, rating: 7.3, imdb: "tt2395427" },
      { title: "Ant-Man", year: 2015, rating: 7.3, imdb: "tt0478970" }
    ]
  },
  {
    saga: "The Infinity Saga",
    phase: "Phase Three",
    tagline: "Everything has been leading to this",
    movies: [
      { title: "Captain America: Civil War", year: 2016, rating: 7.8, imdb: "tt3498820" },
      { title: "Doctor Strange", year: 2016, rating: 7.5, imdb: "tt1211837" },
      { title: "Guardians of the Galaxy Vol. 2", year: 2017, rating: 7.6, imdb: "tt3896198" },
      { title: "Spider-Man: Homecoming", year: 2017, rating: 7.4, imdb: "tt2250912" },
      { title: "Thor: Ragnarok", year: 2017, rating: 7.9, imdb: "tt3501632" },
      { title: "Black Panther", year: 2018, rating: 7.3, imdb: "tt1825683" },
      { title: "Avengers: Infinity War", year: 2018, rating: 8.4, imdb: "tt4154756" },
      { title: "Ant-Man and the Wasp", year: 2018, rating: 7.0, imdb: "tt5095030" },
      { title: "Captain Marvel", year: 2019, rating: 6.8, imdb: "tt4154664" },
      { title: "Avengers: Endgame", year: 2019, rating: 8.4, imdb: "tt4154796" },
      { title: "Spider-Man: Far From Home", year: 2019, rating: 7.4, imdb: "tt6320628" }
    ]
  },
  {
    saga: "The Multiverse Saga",
    phase: "Phase Four",
    tagline: "The multiverse cracks open",
    movies: [
      { title: "Black Widow", year: 2021, rating: 6.7, imdb: "tt3480822" },
      { title: "Shang-Chi and the Legend of the Ten Rings", year: 2021, rating: 7.4, imdb: "tt9376612" },
      { title: "Eternals", year: 2021, rating: 6.3, imdb: "tt9032400" },
      { title: "Spider-Man: No Way Home", year: 2021, rating: 8.2, imdb: "tt10872600" },
      { title: "Doctor Strange in the Multiverse of Madness", year: 2022, rating: 6.9, imdb: "tt9419884" },
      { title: "Thor: Love and Thunder", year: 2022, rating: 6.2, imdb: "tt10648342" },
      { title: "Black Panther: Wakanda Forever", year: 2022, rating: 6.7, imdb: "tt9114286" }
    ]
  },
  {
    saga: "The Multiverse Saga",
    phase: "Phase Five",
    tagline: "New teams, old grudges",
    movies: [
      { title: "Ant-Man and the Wasp: Quantumania", year: 2023, rating: 6.1, imdb: "tt10954600" },
      { title: "Guardians of the Galaxy Vol. 3", year: 2023, rating: 7.9, imdb: "tt6791350" },
      { title: "The Marvels", year: 2023, rating: 5.5, imdb: "tt10676048" },
      { title: "Deadpool & Wolverine", year: 2024, rating: 7.6, imdb: "tt6263850" },
      { title: "Captain America: Brave New World", year: 2025, rating: 5.9, imdb: "tt14513804" },
      { title: "Thunderbolts*", year: 2025, rating: 7.3, imdb: "tt20969586" }
    ]
  },
  {
    saga: "The Multiverse Saga",
    phase: "Phase Six",
    tagline: "It all ends here",
    movies: [
      { title: "The Fantastic Four: First Steps", year: 2025, rating: 7.1, imdb: "tt10676052" },
      { title: "Spider-Man: Brand New Day", year: 2026, rating: null, search: "Spider-Man Brand New Day" },
      { title: "Avengers: Doomsday", year: 2026, rating: null, search: "Avengers Doomsday" },
      { title: "Avengers: Secret Wars", year: 2027, rating: null, search: "Avengers Secret Wars" }
    ]
  }
];
