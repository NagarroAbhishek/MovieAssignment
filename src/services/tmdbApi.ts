import axios from 'axios';
import {PopularMoviesResponse} from '@/types/movie';
import Config from 'react-native-config';


const tmdbApi = axios.create({
  baseURL: 'https://api.themoviedb.org/3',
  params: {
    api_key: Config.TMDB_API_KEY,
  },
});

export const fetchPopularMovies = async (
   page: number = 1,
  language: string = 'en-US',
): Promise<PopularMoviesResponse> => {
  console.log('Config.TMDB_API_KE', Config);
  const response = await tmdbApi.get<PopularMoviesResponse>(
    '/movie/popular',
    {
      params: {
        language,
        page: page,
      },
    },
  );

  return response.data;
};
