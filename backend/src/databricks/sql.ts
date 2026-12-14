import { DBSQLClient } from '@databricks/sql';
import {env} from '../config.js'

let client: DBSQLClient | null=null;
let session:Awaited<ReturnType<DBSQLClient["openSession"]>> | null=null;

async function getSession(){
    if(!client){
        client=new DBSQLClient();
        await client.connect({
            host:env.DATABRICKS_SERVER_HOSTNAME, 
            path:env.DATABRICKS_HTTP_PATH,
            token:env.DATABRICKS_TOKEN
        });
    }
    if(!session){
        session=await client.openSession();
    }
    return session;
}

   export async function queryDatabricks<T extends Record<string,unknown>>(sql:string):Promise<T[]>{
    const extractSession=await getSession();
    const sqlOpereationResult=await extractSession.executeStatement(sql,{
        runAsync:true,
    })
    const rowResult=(await sqlOpereationResult.fetchAll()) as T[];
    await sqlOpereationResult.close();
    return rowResult;
   } 

   export async function pingDatabricks():Promise<boolean>{
    const rows =await queryDatabricks<{ok:number}>("SELECT 1 As ok");
    return rows[0]?.ok===1;
   }