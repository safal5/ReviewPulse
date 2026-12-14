import {Router} from "express";
import {pingDatabricks} from "../databricks/sql.js";
import { pingLakeBase } from "../lakebase/lakebase.js";
export const healthRouter=Router();

healthRouter.get('/',async(req,res)=>{
const [dataBricks,lakeBase]= await Promise.all([
pingDatabricks().catch(()=>false),
pingLakeBase().catch(()=>false)
]);
res.json({
    status:dataBricks && lakeBase,
    services:{
        dataBricks,
        lakeBase

    }
})
})   