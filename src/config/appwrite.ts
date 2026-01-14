import { Client, Account, Databases, ID, Query } from "appwrite";

const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID;
const PROJECT_ID = import.meta.env.VITE_APPWRITE_PROJECT_ID;
const COLUMN_ID = import.meta.env.VITE_APPWRITE_COLUMN_ID;
const endpoint = import.meta.env.VITE_APPWRITE_ENDPOINT;

const client = new Client()
    .setEndpoint(`${endpoint}`)
    .setProject(PROJECT_ID)

const database = new Databases(client);

export const updateSearchCount = async (searchTerm, movies) => {
    //1. use appwrite SDK to check if the searchterm exists in db?
    try {
        const results = await database.listDocuments(DATABASE_ID, COLUMN_ID, [
            Query.equal('search_term', searchTerm)
        ])
        //2. id it exists -> update count
        if (results.documents.length > 0) {
            const doc = results.documents[0]
            await database.updateDocument(DATABASE_ID, COLUMN_ID, doc.$id, {
                count: doc.count + 1
            })
        } else {//if it not exists, create new doc with search team and count as 1
            await database.createDocument(DATABASE_ID, COLUMN_ID, ID.unique(), {
                search_term: searchTerm,
                count: 1,
                movie_id: movies.id,
                poster_url: `https://image.tmdb.org/t/p/w500/${movies.poster_path}`
            })
        }
    } catch (error) {
        console.log(error);
    }
}

export const getTrendingMovies = async () => {
    try {
        const results = await database.listDocuments(DATABASE_ID, COLUMN_ID, [
            Query.limit(5),
            Query.orderDesc("count")
        ]);
        return results.documents;
    } catch (error) {
        console.error(error)
    }
}

export const account = new Account(client);
export { ID };
