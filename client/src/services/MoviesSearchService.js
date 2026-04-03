import axios from 'axios';

export default class MoviesSearchService {
  constructor() {
    this.service = axios.create({
      baseURL: 'https://streaming-availability.p.rapidapi.com',
      headers: {
        'x-rapidapi-key': process.env.REACT_APP_RAPID_API_KEY,
        'x-rapidapi-host': 'streaming-availability.p.rapidapi.com',
      },
    });
  }

  searchMovies({ title, country = 'us', output_language = 'en' }) {
    return this.service
      .get('/shows/search/title', {
        params: {
          title,
          country,
          series_granularity: 'show',
          show_type: 'movie',
          output_language,
        },
      })
      .then((resp) => resp.data)
      .catch((err) => {
        console.error('Error fetching movies:', err);
        return [];
      });
  }
}
