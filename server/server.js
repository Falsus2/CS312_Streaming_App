import express from "express";
import pg from "pg";
import env from "dotenv";
import axios from "axios";
import argon2 from "argon2";
import session from "express-session";
import passport from "passport"
import { Strategy } from "passport-local";

const app = express();
const port = 5000;
env.config();

const db = new pg.Pool({
  user: "postgres",
  host: "localhost",
  database: "StreamingDB",
  password: process.env.DB_PASSWORD,
  port: 5432,
});

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 1000 * 60 * 60 * 24
    }
  })
);

app.use(express.json());
app.use(passport.initialize());
app.use(passport.session());

// Middleware to ensure authentication

function reqAuth(req, res, next) {
  if (req.isAuthenticated()) return next();
  res.status(401).json({
    error: "Access denied."
  });
  console.error("Access denied.")
}

async function reqOwnership(req, res, next) {
  const id = req.params.id;

  try {
    const response = await db.query("SELECT * FROM reviews WHERE id = $1",
      [id]
    );
    if (response.rows[0].reviewer_id !== req.user) {
      console.error("Access denied.");
      return res.status(403).json({
        error: "Access denied."
      });
    }
    next();
  } catch (err) {
    next(err);
  }
}

// --------- Routes start here --------- //

// TMDB Routes

app.get("/api/movies/popular", async (req, res) => {
  // POPULAR MOVIES
  try {
    const response = await axios.get(
      "https://api.themoviedb.org/3/movie/popular", {
        params: {
          api_key: process.env.TMDB_API_KEY
        }
      }
    );
  const popularMovies = response.data;
  res.json(popularMovies);
  } catch (err) {
    res.status(500).json({
      error: "Failed to retrieve popular movies!"
    });
    console.error("Error fetching popular movies.", err);
  }
});

app.get("/api/tv/popular", async(req, res) => {
   // POPULAR TV
  try {
    const response = await axios.get(
      "https://api.themoviedb.org/3/tv/popular", {
        params: {
          api_key: process.env.TMDB_API_KEY
        }
      }
    );
    const popularTv = response.data;
    res.json(popularTv);
  } catch (err) {
    res.status(500).json({
      error: "Failed to retrieve popular TV shows!"
    });
    console.error("Error fetching popular TV.", err);
  }
});

app.get("/api/movies/trending", async (req, res) => {
  // TRENDING MOVIES FOR THE WEEK
  try {
    const response = await axios.get(
      "https://api.themoviedb.org/3/trending/movie/week", {
        params: {
          api_key: process.env.TMDB_API_KEY
        }
      }
    );
    const trendingMovies = response.data;
    res.json(trendingMovies);
  } catch (err) {
    res.status(500).json({
      error: "Failed to retrieve trending movies!"
    });
    console.error("Error fetching trending movies.", err);
  }
});

app.get("/api/tv/trending", async (req, res) => {
  // TRENDING TV FOR THE WEEK
  try {
    const response = await axios.get(
      "https://api.themoviedb.org/3/trending/tv/week", {
        params: {
          api_key: process.env.TMDB_API_KEY
        }
      }
    );
    const trendingTv = response.data;
    res.json(trendingTv);
  } catch (err) {
    res.status(500).json({
      error: "Failed to retrieve trending TV!"
    });
    console.error("Error fetching trending TV.", err);
  }
});

app.get("/api/search", async (req, res) => {
  // SEARCH FOR A MOVIE OR TV SHOW
  console.log(req.query.keyword);
  try {
    const response = await axios.get(
      "https://api.themoviedb.org/3/search/multi", {
        params: {
          query: req.query.keyword,
          api_key: process.env.TMDB_API_KEY
        }
      }
    );
    const searchResults = response.data.results.filter(object => object.media_type !== "person");
    res.json(searchResults);
  } catch (err) {
    res.status(500).json({
      error: "Failed to complete a search!"
    });
    console.error("Error searching for media.", err);
  }
});

app.get("/api/details/:mediaType/:id", async (req, res) => {
  const { mediaType, id } = req.params;

  if (mediaType !== "movie" && mediaType !== "tv") {
    return res.status(400).json({ error: "Invalid Media Type!" });
  }

  // ID ONLY consists of digits!
  if (!/^\d+$/.test(id)) {
    return res.status(400).json({ error: "Invalid Media ID!"});
  }

  try {
    const response = await axios.get(
      `https://api.themoviedb.org/3/${mediaType}/${id}`,
      {
        params: {
          api_key: process.env.TMDB_API_KEY,
          append_to_response: "credits"
        }
      }
    );
    res.json(response.data);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Error fetching media details!"});
  }
});

// Review functionality

// Provide title information from api
async function getTitle(mediaType, id) {

  if (mediaType !== "movie" && mediaType !== "tv") {
    return res.status(400).json({ error: "Invalid Media Type!" });
  }

  if (!/^\d+$/.test(id)) {
    return res.status(400).json({ error: "Invalid Media ID!"});
  }

  try {
    const response = await axios.get(
      `https://api.themoviedb.org/3/${mediaType}/${id}`,
      { params: { api_key: process.env.TMDB_API_KEY } }
    );
    return response.data.title || response.data.name;
  } catch (err) {
    console.error(err.message);
    return null;
  }
}

app.post("/api/reviews", reqAuth, async (req, res) => {
  // Create a review
  const { tmdb_id, media_type, rating, review } = req.body;

  try {
    const title = await getTitle(media_type, tmdb_id);
    if (!title) {
      return res.status(400).json({
        error: "Could not find title."
      });
    }

    await db.query("INSERT INTO reviews (reviewer_id, tmdb_id, title, media_type, rating, review) VALUES ($1, $2, $3, $4, $5, $6)",
      [req.user, tmdb_id, title, media_type, rating, review]
    );
    console.log("Created new review.");
    res.json({
      message: "Created new review."
    });
  } catch (err) {
    console.error("Error creating review.", err);
    res.status(500).json({
      error: "Failed to create review."
    });
  }
});

app.patch("/api/reviews/:id", reqAuth, reqOwnership, async (req, res) => {
  // Edit a review
  const id = req.params.id;
  const { rating, review } = req.body;

  try {
    await db.query("UPDATE reviews SET rating = $1, review = $2 WHERE id = $3",
      [rating, review, id]
    );
    console.log("Edited review with id", id);
    res.json({
      message: "Successfully edited review."
    });
  } catch(err) {
    console.error("Error editing review with id ", id, err);
    res.status(500).json({
      error: "Failed to edit review."
    });
  }
});

app.delete("/api/reviews/:id", reqAuth, reqOwnership, async (req, res) => {
  // Delete a review
  const id = req.params.id;

  try {
    await db.query("DELETE FROM reviews where id = $1",
      [id]
    );
    console.log("Deleted review with id", id);
    res.json({
      message: "Successfully deleted review."
    });
  } catch (err) {
    console.error("Error deleting review with id ", id, err);
    res.status(500).json({
      error: "Failed to delete review."
    });
  }
});

app.get("/api/reviews/:mediaType/:tmdbId", async (req, res) => {
  // Get reviews for a given movie/show
  const { mediaType, tmdbId } = req.params;

  if (mediaType !== "movie" && mediaType !== "tv") {
    return res.status(400).json({
      error: "Media type must be movie or tv."
    });
  }

  try {
    const response = await db.query("SELECT * FROM reviews WHERE tmdb_id = $1 AND media_type = $2",
      [tmdbId, mediaType]
    );
    res.json(response.rows);
  } catch (err) {
    console.error("Error fetching reviews.", err);
    res.status(500).json({
      error: "Failed to fetch reviews."
    });
  }
});

// Profile Bio

app.get("/api/bio", reqAuth, async (req, res) => {
  // Get bio
  try {
    const [bioResponse, reviewResponse] = await Promise.all([
      db.query("SELECT name, fav_movie, fav_genre FROM users WHERE user_id = $1",
        [req.user]
      ),
      db.query("SELECT * FROM reviews WHERE reviewer_id = $1",
        [req.user]
      ),
    ]);
    res.json({
      bio: bioResponse.rows[0],
      reviews: reviewResponse.rows
    });
  } catch (err) {
    res.status(500).json({
      error: "Failed to get bio."
    });
    console.error(err);
  }
});

app.patch("/api/bio", reqAuth, async (req, res) => {
  // Update bio
  const { name, fav_movie, fav_genre } = req.body;

  try {
    await db.query("UPDATE users SET name = $1, fav_movie = $2, fav_genre = $3 WHERE user_id = $4",
      [name, fav_movie, fav_genre, req.user]
    );
    console.log("Updated bio for user", req.user);
    res.json({
      message: "Successfully updated bio."
    });
  } catch (err) {
    res.status(500).json({
      error: "Failed to update bio."
    });
    console.error(err);
  }
});

// Account functionality

app.post("/api/signup", async (req, res) => {
  const { username, password, name, email } = req.body;
  
  try {
    const hashedPassword = await argon2.hash(password);

    await db.query("INSERT INTO users (user_id, password, name, email) VALUES ($1, $2, $3, $4)",
      [username, hashedPassword, name, email]
    );
    console.log("Created new user.");

    req.login(username, (err) => {
      if (err) {
        console.error(err);
        return res.status(500).json({
          error: "Error logging in to new user."
        });
      }
      res.json({
        message: "Created new user."
      });
    });
  } catch (err) {
    // Error code for when the username is in use
    if (err.code == "23505") {
      console.error("Username already in use.");
      return res.status(409).json({
        error: "Username already in use."
      });
    }
    console.error("Error creating new user.");
    res.status(500).json({
      error: "Error creating new user."
    });
  }
});

app.post("/api/login", function(req, res, next) {
  passport.authenticate('local', function(err, user) {
    if (err) { return next(err) }
    if (!user) { 
      return res.status(401).json({
        error: "Username or password incorrect."
      });
    }
    req.login(user, (err) => {
      if (err) {
        console.error(err);
        return res.status(500).json({
          error: "Error logging in."
        });
      }
      res.json({
        message: "Logged in."
      });
      console.log("Logged in.");
    });
  })(req, res, next);
});

app.get("/api/session", async (req, res) => {
  res.json({
    isAuthenticated: req.isAuthenticated(),
    user: req.user || null
  });
});

// End routes

passport.use(
  new Strategy(async function verify(username, password, cb) {
    try {
      const response = await db.query("SELECT password FROM users WHERE user_id = $1",
        [username]
      );
      if (response.rows.length > 0) {
        const hashedPassword = response.rows[0].password;
        if (await argon2.verify(hashedPassword, password)) {
          return cb(null, username);
        } else {
          console.error("Password incorrect.");
          return cb(null, false);
        }
      } else {
        console.error("No user found.");
        return cb(null, false);
      }
    } catch(err) {
      return cb(err);
    }
  })
);

passport.serializeUser((user, cb) => {
  cb(null, user);
})

passport.deserializeUser((user, cb) => {
  cb(null, user);
})

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});