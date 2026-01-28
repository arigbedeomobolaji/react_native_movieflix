import { useRouter } from "expo-router";
import { useCallback } from "react";
import { ActivityIndicator, FlatList, Image, Text, View } from "react-native";

import MovieCard from "@/Components/MovieCard";
import SearchBar from "@/Components/SearchBar";
import TrendingCard from "@/Components/TrendingCard";

import { icons } from "@/constants/icons";
import { images } from "@/constants/images";

import { fetchMovies } from "@/services/api";
import { getTrendingMovies } from "@/services/appwrite";
import useFetch from "@/services/useFetch";

export default function Index() {
  const router = useRouter();

  const {
    data: movies = [],
    loading: moviesLoading,
    error: moviesError,
  } = useFetch(() => fetchMovies({}), true);

  const {
    data: trendingMovies = [],
    loading: trendingLoading,
    error: trendingError,
  } = useFetch(getTrendingMovies);

  const isLoading = moviesLoading || trendingLoading;
  const error = moviesError || trendingError;

  // ---- Renderers (memo-friendly) ----
  const renderMovie = useCallback(
    ({ item }: any) => <MovieCard {...item} />,
    []
  );

  const renderTrending = useCallback(
    ({ item, index }: any) => <TrendingCard movie={item} index={index} />,
    []
  );

  // ---- Header Component ----
  const ListHeader = () => (
    <>
      <Image source={images.bg} className="absolute w-full z-0" />

      <Image source={icons.logo} className="w-12 h-10 mt-20 mb-5 mx-auto" />

      <SearchBar
        onPress={() => router.push("/search")}
        placeholder="Search for a movie"
      />

      {/* Trending Movies */}
      {trendingMovies && trendingMovies?.length > 0 && (
        <View className="mt-10">
          <Text className="text-lg text-white font-bold mb-3">
            Trending Movies
          </Text>

          <FlatList
            data={trendingMovies}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.movie_id.toString()}
            renderItem={renderTrending}
            ItemSeparatorComponent={() => <View className="w-4" />}
          />
        </View>
      )}

      <Text className="text-lg text-white font-bold mt-8 mb-3">
        Latest Movies
      </Text>
    </>
  );

  // ---- Loading ----
  if (isLoading) {
    return (
      <View className="flex-1 bg-primary items-center justify-center">
        <ActivityIndicator size="large" color="#fff" />
      </View>
    );
  }

  // ---- Error ----
  if (error) {
    return (
      <View className="flex-1 bg-primary items-center justify-center px-5">
        <Text className="text-white text-center mb-4">
          Something went wrong.
        </Text>
        <Text className="text-gray-400 text-center">{error.message}</Text>
      </View>
    );
  }

  // ---- Main List ----
  return (
    <View className="flex-1 bg-primary">
      <FlatList
        data={movies}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderMovie}
        numColumns={3}
        ListHeaderComponent={ListHeader}
        columnWrapperStyle={{
          gap: 20,
          paddingRight: 5,
          marginBottom: 10,
        }}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingBottom: 120,
        }}
        showsVerticalScrollIndicator={false}
        removeClippedSubviews
        initialNumToRender={9}
        maxToRenderPerBatch={9}
        windowSize={5}
      />
    </View>
  );
}
