import { icons } from "@/constants/icons";
import { fetchMovieDetails } from "@/services/api";
import useFetch from "@/services/useFetch";
import { router, useLocalSearchParams } from "expo-router";
import React from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";

interface MovieInfoProps {
  label: string;
  value?: string | number | null;
}

const MovieInfo = ({ label, value }: MovieInfoProps) => {
  return (
    <View className="items-start justify-center mt-5">
      <Text className="text-light-200 font-normal text-sm">{label}</Text>
      <Text className="text-light-100 font-bolf text-sm mt-2">
        {value || "N/A"}
      </Text>
    </View>
  );
};

const MovieDetails = () => {
  const { id } = useLocalSearchParams();
  const {
    data: movie,
    loading,
    error,
  } = useFetch(() => fetchMovieDetails(id as string));

  return (
    <View className="bg-primary flex-1">
      <ScrollView
        contentContainerStyle={{
          paddingBottom: 80,
        }}
      >
        <View>
          <Image
            source={{
              uri: `https://image.tmdb.org/t/p/w500${movie?.poster_path}`,
            }}
            resizeMode="stretch"
            className="w-full h-[550px]"
          />
        </View>
        <View className="items-start justify-center mt-5 px-5">
          <Text className="text-white text-xl font-bold">{movie?.title}</Text>
          <View className="flex-row items-center gap-x-1 mt-2">
            <Text className="text-light-200 text-sm">
              {movie?.release_date?.split("-")[0]}
            </Text>
            <Text className="text-light-200 text-sm">{movie?.runtime}m</Text>
          </View>
          <View className="flex-row items-center bg-dark-100 px-2 py-1 rounded-md gap-x-1 mt-2">
            <Image source={icons.star} className="size-4" />
            <Text className="text-white font-bold text-sm ">
              {Math.round(movie?.vote_average ?? 0)}/10
            </Text>
            <Text className="text-white font-bold text-sm ">
              {movie?.vote_count} votes
            </Text>
          </View>
          <MovieInfo label="Overview" value={movie?.overview} />
          <MovieInfo
            label="Genres"
            value={movie?.genres?.map((g) => g.name).join(" - ") || "N/A"}
          />
          <View className="flex-1 flex-row justify-between w-1/2">
            <MovieInfo
              label="Budget"
              value={`${
                movie?.budget
                  ? `$${parseFloat(
                      (movie?.budget / 1_000_000).toFixed(2)
                    )} Millions`
                  : "N/A"
              }`}
            />
            <MovieInfo
              label="Revenue"
              value={`${
                movie?.revenue
                  ? `$${parseFloat(
                      (movie?.revenue / 1_000_000).toFixed(2)
                    )} Millions`
                  : "N/A"
              }`}
            />
          </View>
          <MovieInfo
            label="Production Companies"
            value={
              movie?.production_companies.map((c) => c.name).join(" - ") ||
              "N/A"
            }
          />
        </View>
      </ScrollView>
      <TouchableOpacity
        className="absolute bottom-5 left-0 right-0 mx-5 bg-accent rounded-lg py-3.5 flex flex-row items-center justify-center z-50"
        onPress={router.back}
      >
        <Image
          source={icons.arrow}
          className="size-5 mr-1 mt-0.5 rotate-180"
          tintColor="#fff"
        />
        <Text className="text-white font-semibold text-base">Go back</Text>
      </TouchableOpacity>
    </View>
  );
};

export default MovieDetails;

/* 


{"adult": false, "backdrop_path": "/xV1EfNSEg6id6juJPr1vM6p9x5X.jpg", "belongs_to_collection": null, "budget": 3500000, "genres": [{"id": 18, "name": "Drama"}, {"id": 53, "name": "Thriller"}, {"id": 80, "name": "Crime"}], "homepage": "", "id": 979, "imdb_id": "tt0290673", "origin_country": ["FR"], "original_language": "fr", "original_title": "Irréversible", "overview": "A woman’s lover and her ex-boyfriend take justice into their own hands after she becomes the victim of a rapist. Because some acts can’t be undone. Because man is an animal. Because the desire for vengeance is a natural impulse. Because most crimes remain unpunished.", "popularity": 10.5491, "poster_path": "/rxeDxo8FvZpLu6iplNpxdtAVnfu.jpg", "production_companies": [{"id": 856, "logo_path": "/3tfzS2CrX6Ntbu927XzHXEPDA6y.png", "name": "Wild Bunch", "origin_country": "FR"}, {"id": 616, "logo_path": "/aeBPwUMUqIOFnt3Fxv9fC91hBuq.png", "name": "Eskwad", "origin_country": "FR"}, {"id": 694, "logo_path": "/5LEHONGkZBIoWvp1ygHOF8iyi1M.png", "name": "StudioCanal", "origin_country": "FR"}, {"id": 1157, "logo_path": "/2MXuq4DGo1GhjavHHxPlsWrtyD.png", "name": "Les Cinémas de la Zone", "origin_country": "FR"}, {"id": 4176, "logo_path": null, "name": "Nord-Ouest Productions", "origin_country": "FR"}, {"id": 19233, "logo_path": null, "name": "120 Films", "origin_country": "FR"}, {"id": 104, "logo_path": "/9aotxauvc9685tq9pTcRJszuT06.png", "name": "Canal+", "origin_country": "FR"}], "production_countries": [{"iso_3166_1": "FR", "name": "France"}], "release_date": "2002-05-22", "revenue": 6500000, "runtime": 93, "spoken_languages": [{"english_name": "English", "iso_639_1": "en", "name": "English"}, {"english_name": "French", "iso_639_1": "fr", "name": "Français"}, {"english_name": "Italian", "iso_639_1": "it", "name": "Italiano"}, {"english_name": "Spanish", "iso_639_1": "es", "name": "Español"}], "status": "Released", "tagline": "Time destroys everything.", "title": "Irreversible", "video": false, "vote_average": 7.179, "vote_count": 3178}
*/
