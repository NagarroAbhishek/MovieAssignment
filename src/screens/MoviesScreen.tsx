
import React, {useCallback, useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';

import {useTranslation} from 'react-i18next';
import {useAppDispatch} from '../hooks/useAppDispatch';
import {logout} from '@/store/authSlice';

import MovieCard from '@/components/MovieCard';
import {Movie} from '@/types/movie';
import {fetchPopularMovies} from '@/services/tmdbApi';

import {changeAppLanguage} from '@/localization/changeLanguage';

const MoviesScreen = () => {
  const {t, i18n} = useTranslation();
  const dispatch = useAppDispatch();

  const language = i18n.language.startsWith('ar') ? 'ar' : 'en-US';

  const [movies, setMovies] = useState<Movie[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [initialLoading, setInitialLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(false);
  const [loadMoreError, setLoadMoreError] = useState(false);

  const loadInitialMovies = useCallback(async () => {
    try {
      setInitialLoading(true);
      setError(false);

      const response = await fetchPopularMovies(1, language);
      setMovies(response.results);
      setPage(response.page);
      setTotalPages(response.total_pages);
    } catch (e) {
      console.error('Initial movies request failed:', e);
      setError(true);
    } finally {
      setInitialLoading(false);
    }
  }, [language]);

  useEffect(() => {
    loadInitialMovies();
  }, [loadInitialMovies]);

  const loadMoreMovies = async () => {
    if (loadingMore || initialLoading || page >= totalPages) {
      return;
    }

    try {
      setLoadingMore(true);
      setLoadMoreError(false);

      const nextPage = page + 1;

      const response = await fetchPopularMovies(
        nextPage,
        language,
      );

      setMovies(previousMovies => {
        const existingIds = new Set(previousMovies.map(movie => movie.id));

        const newMovies = response.results.filter(
          movie => !existingIds.has(movie.id),
        );

        return [...previousMovies, ...newMovies];
      });

      setPage(response.page);
      setTotalPages(response.total_pages);
    } catch (e) {
      console.error('Load more movies failed:', e);
      setLoadMoreError(true);
    } finally {
      setLoadingMore(false);
    }
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  if (initialLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#1565C0" />
        <Text style={styles.statusText}>
          {t('loading')}
        </Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.statusText}>
          {t('errorLoadingMovies')}
        </Text>

        <TouchableOpacity
          style={styles.actionButton}
          onPress={loadInitialMovies}>
          <Text style={styles.actionButtonText}>
            {t('retry')}
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          {t('popularMovies')}
        </Text>

        <View style={styles.headerActions}>
          <TouchableOpacity
            onPress={changeAppLanguage}
            style={styles.headerButton}>
            <Text style={styles.headerButtonText}>
              {language === 'ar' ? 'English' : 'العربية'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleLogout}
            style={styles.headerButton}>
            <Text style={styles.headerButtonText}>
              {t('logout')}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={movies}
        keyExtractor={item => item.id.toString()}
        renderItem={({item}) => <MovieCard movie={item} />}
        numColumns={2}
        key={language}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={styles.columnWrapper}
        onEndReached={loadMoreMovies}
        onEndReachedThreshold={0.5}
        ListFooterComponent={
          loadingMore ? (
            <View style={styles.footer}>
              <ActivityIndicator size="large" color="#1565C0" />
              <Text style={styles.footerText}>
                {t('loadingMore')}
              </Text>
            </View>
          ) : loadMoreError ? (
            <TouchableOpacity
              style={styles.actionButton}
              onPress={loadMoreMovies}>
              <Text style={styles.actionButtonText}>
                {t('retry')}
              </Text>
            </TouchableOpacity>
          ) : page >= totalPages ? (
            <Text style={styles.footerText}>
              {t('noMoreMovies')}
            </Text>
          ) : null
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#FFFFFF',
  },
  headerTitle: {
    flex: 1,
    fontSize: 20,
    fontWeight: 'bold',
    color: '#222222',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerButton: {
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  headerButtonText: {
    color: '#1565C0',
    fontWeight: '600',
  },
  listContent: {
    paddingHorizontal: 8,
    paddingBottom: 20,
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  statusText: {
    fontSize: 16,
    color: '#333333',
    marginTop: 12,
    textAlign: 'center',
  },
  footer: {
    paddingVertical: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
    marginTop: 8,
    paddingVertical: 12,
  },
  actionButton: {
    marginTop: 16,
    backgroundColor: '#1565C0',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    alignSelf: 'center',
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});

export default MoviesScreen;
