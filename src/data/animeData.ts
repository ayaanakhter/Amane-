export interface StreamingPlatform {
  name: string;
  color: string;
  url: string;
}

export interface Anime {
  id: number;
  title: string;
  japaneseTitle?: string;
  synopsis: string;
  image: string;
  rating: number;
  episodes: number;
  status: 'Ongoing' | 'Completed' | 'Upcoming';
  year: number;
  genres: string[];
  platforms: string[];
  trending?: boolean;
  popular?: boolean;
}

export const streamingPlatforms: StreamingPlatform[] = [
  { name: 'Netflix', color: '#E50914', url: 'https://netflix.com' },
  { name: 'Crunchyroll', color: '#F47521', url: 'https://crunchyroll.com' },
  { name: 'Funimation', color: '#5C1F99', url: 'https://funimation.com' },
  { name: 'Hulu', color: '#1CE783', url: 'https://hulu.com' },
  { name: 'Prime Video', color: '#00A8E1', url: 'https://primevideo.com' },
  { name: 'Disney+', color: '#113CCF', url: 'https://disneyplus.com' },
  { name: 'HBO Max', color: '#991EEB', url: 'https://hbomax.com' },
  { name: 'Apple TV+', color: '#1D1D1F', url: 'https://tv.apple.com' },
];

export const genres = [
  'Action', 'Adventure', 'Comedy', 'Drama', 'Fantasy', 
  'Horror', 'Isekai', 'Mecha', 'Mystery', 'Romance', 
  'Sci-Fi', 'Slice of Life', 'Sports', 'Supernatural', 'Thriller'
];

export const animeList: Anime[] = [
  {
    id: 1,
    title: 'One Piece',
    japaneseTitle: 'ワンピース',
    synopsis: 'Follow Monkey D. Luffy and his pirate crew as they search for the ultimate treasure, the One Piece, in a world of endless oceans and islands.',
    image: '/images/anime/one-piece.jpg',
    rating: 9.5,
    episodes: 1070,
    status: 'Ongoing',
    year: 1999,
    genres: ['Action', 'Adventure', 'Comedy', 'Fantasy'],
    platforms: ['Netflix', 'Crunchyroll', 'Funimation', 'Hulu'],
    trending: true,
    popular: true,
  },
  {
    id: 2,
    title: 'Naruto Shippuden',
    japaneseTitle: 'ナルト疾風伝',
    synopsis: 'Naruto Uzumaki returns to Konoha after training with Jiraiya, ready to face the Akatsuki and protect his friends and village.',
    image: '/images/anime/naruto.jpg',
    rating: 9.2,
    episodes: 500,
    status: 'Completed',
    year: 2007,
    genres: ['Action', 'Adventure', 'Fantasy'],
    platforms: ['Netflix', 'Crunchyroll', 'Hulu'],
    popular: true,
  },
  {
    id: 3,
    title: 'Attack on Titan',
    japaneseTitle: '進撃の巨人',
    synopsis: 'In a world where humanity lives inside cities surrounded by enormous walls, a young boy vows to destroy the Titans after they destroy his hometown.',
    image: '/images/anime/attack-on-titan.jpg',
    rating: 9.8,
    episodes: 87,
    status: 'Completed',
    year: 2013,
    genres: ['Action', 'Drama', 'Fantasy', 'Horror'],
    platforms: ['Crunchyroll', 'Funimation', 'Hulu'],
    trending: true,
    popular: true,
  },
  {
    id: 4,
    title: 'Demon Slayer',
    japaneseTitle: '鬼滅の刃',
    synopsis: 'Tanjiro Kamado becomes a demon slayer to save his sister and avenge his family after demons slaughter them.',
    image: '/images/anime/demon-slayer.jpg',
    rating: 9.7,
    episodes: 55,
    status: 'Ongoing',
    year: 2019,
    genres: ['Action', 'Fantasy', 'Supernatural'],
    platforms: ['Netflix', 'Crunchyroll', 'Funimation'],
    trending: true,
    popular: true,
  },
  {
    id: 5,
    title: 'Jujutsu Kaisen',
    japaneseTitle: '呪術廻戦',
    synopsis: 'Yuji Itadori joins a secret organization of Jujutsu Sorcerers to kill a powerful Curse named Ryomen Sukuna, of whom Yuji becomes the host.',
    image: '/images/anime/jujutsu-kaisen.jpg',
    rating: 9.6,
    episodes: 47,
    status: 'Ongoing',
    year: 2020,
    genres: ['Action', 'Fantasy', 'Supernatural'],
    platforms: ['Crunchyroll', 'HBO Max'],
    trending: true,
    popular: true,
  },
  {
    id: 6,
    title: 'My Hero Academia',
    japaneseTitle: '僕のヒーローアカデミア',
    synopsis: 'In a world where people with superpowers are the norm, Izuku Midoriya dreams of becoming a hero despite being born without powers.',
    image: '/images/anime/my-hero-academia.jpg',
    rating: 9.4,
    episodes: 138,
    status: 'Ongoing',
    year: 2016,
    genres: ['Action', 'Adventure', 'Comedy'],
    platforms: ['Crunchyroll', 'Funimation', 'Hulu'],
    trending: true,
    popular: true,
  },
  {
    id: 7,
    title: 'Spy x Family',
    japaneseTitle: 'スパイファミリー',
    synopsis: 'A spy on an undercover mission gets married and adopts a child as part of his cover. But his wife and daughter have secrets of their own.',
    image: '/images/anime/spy-x-family.jpg',
    rating: 9.3,
    episodes: 37,
    status: 'Ongoing',
    year: 2022,
    genres: ['Action', 'Comedy', 'Slice of Life'],
    platforms: ['Netflix', 'Crunchyroll'],
    trending: true,
  },
  {
    id: 8,
    title: 'Fullmetal Alchemist: Brotherhood',
    japaneseTitle: '鋼の錬金術師 FULLMETAL ALCHEMIST',
    synopsis: 'Two brothers search for a Philosopher\'s Stone after an attempt to revive their mother goes wrong and leaves them in damaged physical forms.',
    image: '/images/anime/fullmetal-alchemist.jpg',
    rating: 9.9,
    episodes: 64,
    status: 'Completed',
    year: 2009,
    genres: ['Action', 'Adventure', 'Drama', 'Fantasy'],
    platforms: ['Netflix', 'Crunchyroll', 'Funimation'],
    popular: true,
  },
  {
    id: 9,
    title: 'Sword Art Online',
    japaneseTitle: 'ソードアート・オンライン',
    synopsis: 'Players of a virtual reality MMORPG are trapped and must fight for their survival. Death in the game means death in real life.',
    image: '/images/anime/sword-art-online.jpg',
    rating: 8.9,
    episodes: 96,
    status: 'Ongoing',
    year: 2012,
    genres: ['Action', 'Adventure', 'Fantasy', 'Romance', 'Sci-Fi'],
    platforms: ['Netflix', 'Crunchyroll', 'Funimation', 'Hulu'],
    popular: true,
  },
  {
    id: 10,
    title: 'Tokyo Ghoul',
    japaneseTitle: '東京喰種トーキョーグール',
    synopsis: 'A college student is attacked by a ghoul, a being that feeds on human flesh. He later receives an organ transplant from the ghoul, becoming part ghoul himself.',
    image: '/images/anime/tokyo-ghoul.jpg',
    rating: 9.0,
    episodes: 48,
    status: 'Completed',
    year: 2014,
    genres: ['Action', 'Drama', 'Horror', 'Supernatural'],
    platforms: ['Netflix', 'Crunchyroll', 'Funimation', 'Hulu'],
  },
  {
    id: 11,
    title: 'Hunter x Hunter',
    japaneseTitle: 'HUNTER×HUNTER',
    synopsis: 'Gon Freecss aspires to become a Hunter, an exceptional being capable of greatness. With his friends and his potential, he seeks his father.',
    image: '/images/anime/hunter-x-hunter.jpg',
    rating: 9.7,
    episodes: 148,
    status: 'Completed',
    year: 2011,
    genres: ['Action', 'Adventure', 'Fantasy'],
    platforms: ['Netflix', 'Crunchyroll', 'Hulu'],
    popular: true,
  },
];

export const getTrendingAnime = () => animeList.filter(anime => anime.trending);
export const getPopularAnime = () => animeList.filter(anime => anime.popular);
export const getAnimeByPlatform = (platform: string) => 
  animeList.filter(anime => anime.platforms.includes(platform));
export const getAnimeByGenre = (genre: string) => 
  animeList.filter(anime => anime.genres.includes(genre));
