import { MongoClient, type MongoClientOptions } from "mongodb";
import { attachDatabasePool } from "@vercel/functions";

const options: MongoClientOptions = {
	appName: "vite-vercel-mongodb",
	serverSelectionTimeoutMS: 5_000,
	maxIdleTimeMS: 5_000,
	minPoolSize: 0,
};

declare global {
	var mongoClient: MongoClient | undefined;
}

export function getMongoClient(): MongoClient {
	if (!globalThis.mongoClient) {
		const uri = process.env.MONGO_STORAGE_MONGODB_URI;

		if (!uri) {
			throw new Error("MONGO_STORAGE_MONGODB_URI is not configured");
		}

		const client = new MongoClient(uri, options);

		attachDatabasePool(client);
		globalThis.mongoClient = client;
	}

	return globalThis.mongoClient;
}
