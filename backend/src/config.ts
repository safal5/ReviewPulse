import {config as loadEnv} from "dotenv";
import {z} from "zod";
import path from "node:path";
import {fileURLToPath} from "node:url";

const backendDir=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
loadEnv({path:path.join(backendDir,".env")});

const envSchema=z.object({
    PORT:z.coerce.number().default(4000), 
    DATABRICKS_TOKEN:z.string(),
    DATABRICKS_HOST:z.url(),
    DATABRICKS_SERVER_HOSTNAME:z.string(),
    DATABRICKS_HTTP_PATH:z.string(),
    DATABRICKS_CATALOG:z.string().default("ReviewPulse"),  
    DATABASE_URL:z.string(),

})

export const env=envSchema.parse(process.env);
export const catalog=env.DATABRICKS_CATALOG;