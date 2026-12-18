
import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
} from 'react-native';
import {Movie} from '@/types/movie';

interface MovieCardProps {
  movie: Movie;
}

const MovieCard: React.FC<MovieCardProps> = ({movie}) => {

  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : undefined;

  return (
    <View style={styles.card}>
      {posterUrl ? (
        <Image
          source={{uri: posterUrl}}
          style={styles.poster}
          resizeMode="cover"
        />
      ) : (
        <View style={[styles.poster, styles.placeholder]}>
          <Text style={styles.placeholderText}>
            No Image
          </Text>
        </View>
      )}

      <Text
        numberOfLines={2}
        style={styles.title}
      >
        {movie.title}
      </Text>
       <Text
        numberOfLines={2}
        style={styles.subTitle}
      >
        {movie.overview}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    overflow: 'hidden',
    elevation: 3,
  },
  poster: {
    width: '100%',
    height: 220,
    backgroundColor: '#EEEEEE',
  },
  placeholder: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: '#777777',
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: '#222222',
    paddingTop: 10,
    paddingStart: 10, 
    paddingEnd: 10,
    paddingBlock: 5

  },
   subTitle: {
    fontSize: 12,
    fontWeight: '400',
    color: '#222222',
    paddingStart: 10 ,
    paddingEnd: 10,
    minHeight: 50,
  },
});

export default MovieCard;
