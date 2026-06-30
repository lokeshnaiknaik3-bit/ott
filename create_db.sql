CREATE DATABASE IF NOT EXISTS streamnest;
USE streamnest;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL
);

-- Content categories
CREATE TABLE IF NOT EXISTS categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE,
  description TEXT
);

-- Content table for movies, shows, and series
CREATE TABLE IF NOT EXISTS content (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  type ENUM('movie', 'show', 'series') NOT NULL,
  category_id INT,
  image_url VARCHAR(500) NOT NULL,
  description TEXT,
  release_year INT,
  rating DECIMAL(3,1),
  duration VARCHAR(20),
  seasons INT DEFAULT NULL,
  host VARCHAR(100) DEFAULT NULL,
  rank_position INT DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(id)
);

-- Insert categories
INSERT INTO categories (name, description) VALUES
('Action', 'Action movies and shows'),
('Drama', 'Dramatic content'),
('Comedy', 'Comedy shows and movies'),
('Thriller', 'Thriller and suspense content'),
('Documentary', 'Documentary content'),
('Talk Show', 'Talk shows and variety programs');

-- Insert sample content with real image URLs
INSERT INTO content (title, type, category_id, image_url, description, release_year, rating, duration, seasons, host, rank_position) VALUES
-- Top 10 Movies
('Oppenheimer', 'movie', 1, 'https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg', 'The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.', 2023, 8.4, '180 min', NULL, NULL, 1),
('Barbie', 'movie', 3, 'https://image.tmdb.org/t/p/w500/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg', 'Barbie suffers a crisis that leads her to question her world and her existence.', 2023, 7.2, '114 min', NULL, NULL, 2),
('Mission: Impossible - Dead Reckoning Part One', 'movie', 1, 'https://image.tmdb.org/t/p/w500/NNxYkU70HPurnNCSiCjYAmacwm.jpg', 'Ethan Hunt and his IMF team embark on their most dangerous mission yet.', 2023, 7.7, '163 min', NULL, NULL, 3),
('Guardians of the Galaxy Vol. 3', 'movie', 1, 'https://image.tmdb.org/t/p/w500/r2J02Z2OpNTctfOSN1Ydgii51I3.jpg', 'Still reeling from the loss of Gamora, Peter Quill rallies his team to defend the universe.', 2023, 8.0, '150 min', NULL, NULL, 4),
('Fast X', 'movie', 1, 'https://image.tmdb.org/t/p/w500/fiVW06jE7z9YnO4trhaMEdclSiC.jpg', 'Dom Toretto and his family are targeted by the vengeful son of drug kingpin Hernan Reyes.', 2023, 6.8, '141 min', NULL, NULL, 5),
('The Flash', 'movie', 1, 'https://image.tmdb.org/t/p/w500/rktBmE5wdmXV0iDJDpkLwFAeHuz.jpg', 'Barry Allen uses his super speed to change the past, but his attempt to save his family creates a world without super heroes.', 2023, 6.7, '144 min', NULL, NULL, 6),

-- Your Next Watch (Series)
('The Crown', 'series', 2, 'https://image.tmdb.org/t/p/w500/7k3O7YzFbJhKqQjVqHqHqHqHqHqH.jpg', 'The story of Queen Elizabeth II and the events that shaped the second half of the twentieth century.', 2016, 8.7, '60 min', 6, NULL, NULL),
('Stranger Things', 'series', 4, 'https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg', 'When a young boy disappears, his mother, a police chief and his friends must confront terrifying supernatural forces.', 2016, 8.7, '50 min', 4, NULL, NULL),
('Wednesday', 'series', 4, 'https://image.tmdb.org/t/p/w500/9PFonBhy4cQy7Jz20NpMygczOkv.jpg', 'Smart, sarcastic and a little dead inside, Wednesday Addams investigates a murder spree while making new friends.', 2022, 8.1, '45 min', 1, NULL, NULL),
('Bridgerton', 'series', 2, 'https://image.tmdb.org/t/p/w500/34OGJDfeDnJuaJjE2OtlBFZz6EG.jpg', 'Wealth, lust, and betrayal set against the backdrop of Regency-era England.', 2020, 7.3, '60 min', 3, NULL, NULL),
('The Witcher', 'series', 1, 'https://image.tmdb.org/t/p/w500/7vjaCdMw15FEbXyLQTVa04URsPm.jpg', 'Geralt of Rivia, a solitary monster hunter, struggles to find his place in a world where people often prove more wicked than beasts.', 2019, 8.0, '60 min', 3, NULL, NULL),
('Money Heist', 'series', 4, 'https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg', 'Eight thieves take hostages and lock themselves in the Royal Mint of Spain as a criminal mastermind manipulates the police.', 2017, 8.2, '50 min', 5, NULL, NULL),

-- Shows
('The Tonight Show Starring Jimmy Fallon', 'show', 6, 'https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg', 'Jimmy Fallon hosts the Tonight Show, featuring comedy, celebrity interviews, and musical performances.', 2014, 6.8, '60 min', NULL, 'Jimmy Fallon', NULL),
('Saturday Night Live', 'show', 6, 'https://image.tmdb.org/t/p/w500/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg', 'A late-night live television sketch comedy and variety show.', 1975, 7.5, '90 min', NULL, 'Various', NULL),
('The Daily Show with Trevor Noah', 'show', 6, 'https://image.tmdb.org/t/p/w500/NNxYkU70HPurnNCSiCjYAmacwm.jpg', 'Trevor Noah and The Daily Show correspondents tackle the biggest stories in news, politics and entertainment.', 2015, 7.8, '30 min', NULL, 'Trevor Noah', NULL),
('Late Night with Seth Meyers', 'show', 6, 'https://image.tmdb.org/t/p/w500/r2J02Z2OpNTctfOSN1Ydgii51I3.jpg', 'Seth Meyers hosts a late-night talk show featuring comedy, celebrity interviews, and musical performances.', 2014, 6.9, '60 min', NULL, 'Seth Meyers', NULL),
('The View', 'show', 6, 'https://image.tmdb.org/t/p/w500/fiVW06jE7z9YnO4trhaMEdclSiC.jpg', 'A daytime talk show featuring a panel of women discussing current events and hot topics.', 1997, 5.8, '60 min', NULL, 'Various', NULL),
('Good Morning America', 'show', 6, 'https://image.tmdb.org/t/p/w500/rktBmE5wdmXV0iDJDpkLwFAeHuz.jpg', 'A morning news and talk show featuring news, weather, and entertainment segments.', 1975, 6.2, '120 min', NULL, 'Various', NULL),

-- Popular Series
('Breaking Bad', 'series', 2, 'https://image.tmdb.org/t/p/w500/ggFHVNu6YYI5L9pCfOacjizRGt.jpg', 'A high school chemistry teacher turned methamphetamine manufacturer partners with a former student.', 2008, 9.5, '47 min', 5, NULL, NULL),
('Game of Thrones', 'series', 2, 'https://image.tmdb.org/t/p/w500/u3bZgnGQ9T01sWNhyveQz0wH0Hl.jpg', 'Nine noble families fight for control over the lands of Westeros, while an ancient enemy returns after being dormant for millennia.', 2011, 9.3, '57 min', 8, NULL, NULL),
('Friends', 'series', 3, 'https://image.tmdb.org/t/p/w500/f496cm9enuEsZkSPzCwnTEGKpBW.jpg', 'Follows the personal and professional lives of six twenty to thirty-something-year-old friends living in Manhattan.', 1994, 8.9, '22 min', 10, NULL, NULL),
('The Office', 'series', 3, 'https://image.tmdb.org/t/p/w500/qWnJzyZhyy74gjpSjIXWmuk0ifX.jpg', 'A mockumentary on a group of typical office workers, where the workday consists of ego clashes, inappropriate behavior, and tedium.', 2005, 8.9, '22 min', 9, NULL, NULL),
('Stranger Things', 'series', 4, 'https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg', 'When a young boy disappears, his mother, a police chief and his friends must confront terrifying supernatural forces.', 2016, 8.7, '50 min', 4, NULL, NULL),
('The Crown', 'series', 2, 'https://image.tmdb.org/t/p/w500/7k3O7YzFbJhKqQjVqHqHqHqHqHqH.jpg', 'The story of Queen Elizabeth II and the events that shaped the second half of the twentieth century.', 2016, 8.7, '60 min', 6, NULL, NULL); 