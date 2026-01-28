import { Client, ID, Query, TablesDB } from "react-native-appwrite";

const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID!;
const TABLE_ID = process.env.EXPO_PUBLIC_APPWRITE_TABLE_ID!;

const initialObj = {
  databaseId: DATABASE_ID,
  tableId: TABLE_ID,
};

const client = new Client()
  .setEndpoint(process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT!)
  .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!);

const tablesDB = new TablesDB(client);

// Track the searches made by a user
export const updateSearchCount = async (query: string, movie: Movie) => {
  try {
    const result = await tablesDB.listRows({
      ...initialObj,
      queries: [Query.equal("searchTerm", query)],
    });

    if (result.rows.length > 0) {
      const existingMovie = result.rows[0];

      await tablesDB.updateRow({
        ...initialObj,
        rowId: existingMovie?.$id.toString() || "",
        data: {
          count: existingMovie.count + 1,
        },
      });
    } else {
      await tablesDB.createRow({
        ...initialObj,
        rowId: ID.unique(),
        data: {
          searchTerm: query,
          movie_id: movie.id,
          title: movie.title,
          count: 1,
          poster_url: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
        },
      });
    }
  } catch (error) {
    console.log(error);
    throw error;
  }
  // check if a record of that search has already been stored
  // if a document is found increment the searchCount filed
  // if no document is found create a new document in Appwrite db and initialize the count to 1
};

export const getTrendingMovies = async (): Promise<TrendingMovie[]> => {
  try {
    const result = await tablesDB.listRows({
      ...initialObj,
      queries: [Query.limit(5), Query.orderDesc("count")],
    });

    if (result.rows) {
      return result?.rows as unknown as TrendingMovie[];
    }
    return [];
  } catch (error) {
    console.log(error);
    throw error;
  }
};
