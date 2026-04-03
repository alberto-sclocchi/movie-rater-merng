
export class ReelBotService {
  constructor(apiKey = process.env.REACT_APP_OPEN_AI_KEY) {
    if (!apiKey) {
      throw new Error('OpenAI API key is not set in environment variables.');
    }
    this.apiKey = apiKey;
  }

  async getSuggestion(movies) {
    if (!movies || movies.length === 0) {
      throw new Error('No movies provided.');
    }
    const prompt = `Suggest 3 movies for a user who rated these movies: ${movies
      .map((m) => `${m.title} (${m.rating}/10)`).join(', ')}. Only return the movie title and year and where they are available to stream. Format: "Title (Year) - Streaming Service".`;

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: prompt }, { role: 'system', content: 'You are a helpful movie recommendation assistant called ReelBot.' }],
        max_tokens: 50,
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch suggestion from OpenAI.');
    }
    const json = await response.json();
    return json.choices?.[0]?.message?.content?.trim() || 'No suggestion found.';
  }
}