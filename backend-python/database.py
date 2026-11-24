import asyncio
from pymongo import AsyncMongoClient
from config import settings

async def check_connection():
    client = AsyncMongoClient(
    settings.mongodb_uri,
    serverSelectionTimeoutMS=5000
    )
    try:
        database = client[settings.mongodb_database]
        result = await database.command("ping")
        print("Raspuns MongoDB:", result)
    finally:
        await client.close()

if __name__ == "__main__":
    asyncio.run(check_connection())