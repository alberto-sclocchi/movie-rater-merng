# Movie Rater MERNG

A full-stack MERN (MongoDB, Express, React, Node.js, GraphQL) application for rating, reviewing, and discovering movies. Includes AI-powered movie recommendations and streaming availability search.

## Features

- **User Authentication**: Sign up, log in, and manage your session securely with JWT.
- **Movie Dashboard**: Add, remove, and rate movies. Movies are sorted by rating.
- **Movie Detail Modal & Page**: View detailed info, cast, directors, and reviews for each movie.
- **Review System**: Add reviews and ratings to movies.
- **Search & Add Movies**: Search for movies using the RapidAPI Streaming Availability API and add them to your dashboard.
- **AI Movie Suggestions (ReelBot)**: Get personalized movie recommendations from OpenAI based on your first 5 rated movies. ReelBot suggests 3 movies and tells you where to stream them.
- **Streaming Availability**: See where a movie is available to stream using the RapidAPI service.
- **Modern UI**: Responsive, clean, and user-friendly interface with modals and CSS modules.

## Tech Stack
- **Frontend**: React, Apollo Client, CSS Modules
- **Backend**: Node.js, Express, Apollo Server, MongoDB, Mongoose, GraphQL
- **APIs**: OpenAI (for AI suggestions), RapidAPI Streaming Availability

