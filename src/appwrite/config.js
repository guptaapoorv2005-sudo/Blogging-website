import conf from '../conf/conf'
import { Client, ID, Query, Storage, TablesDB } from "appwrite";

export class Service{
    client = new Client();
    tablesDB;
    storage;

    constructor(){
        this.client.setEndpoint(conf.appwriteUrl);
        this.client.setProject(conf.appwriteProjectId);

        this.tablesDB = new TablesDB(this.client)

        this.storage = new Storage(this.client);
    }

    async createPost({title,content,slug,featuredImage,status,userId}){
        try {
            return await this.tablesDB.createRow({
                databaseId: conf.appwriteDatabaseId,
                tableId: conf.appwriteCollectionId,
                rowId: slug,
                data: {
                    title,
                    content,
                    featuredImage,
                    status,
                    userId
                },
            })
        } 
        catch (error) {
            console.log("appwrite services :: config :: createPost :: error",error)
        }
    }

    async updatePost(slug,{title,content,featuredImage,status}){
        try {
            return await this.tablesDB.updateRow({
                databaseId: conf.appwriteDatabaseId,
                tableId: conf.appwriteCollectionId,
                rowId: slug,
                data: {
                    title,
                    content,
                    featuredImage,
                    status
                },
            })    
        } 
        catch (error) {
            console.log("appwrite services :: config :: updatePost :: error",error)
        }
    }

    async deletePost(slug){
        try {
            await this.tablesDB.deleteRow({
                databaseId: conf.appwriteDatabaseId,
                tableId: conf.appwriteCollectionId,
                rowId: slug
            })
            return true;
        } 
        catch (error) {
            console.log("appwrite services :: config :: deletePost :: error",error)
            return false;
        }
    }

    async getPost(slug){
        try {
            return await this.tablesDB.getRow(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug
            )
        } 
        catch (error) {
            console.log("appwrite services :: config :: getPost :: error",error)
            return false
        }
    }

    async getPosts(queries=[Query.equal("status",["active"])]){
        try {
            return await this.tablesDB.listRows({
                databaseId: conf.appwriteDatabaseId,
                tableId: conf.appwriteCollectionId,
                queries: queries
            })    
        } 
        catch (error) {
            console.log("appwrite services :: config :: getPosts :: error",error)
        }
    }

    async uploadFile(file){
        try {
            return await this.storage.createFile({
                bucketId: conf.appwriteBucketId,
                fileId: ID.unique(),
                file
            })
        } catch (error) {
            console.log("appwrite services :: config :: uploadFile :: error",error);
            return false;
        }
    }

    async deleteFile(fileId){
        try {
            await this.storage.deleteFile({
                bucketId: conf.appwriteBucketId,
                fileId
            })
            return true;
        } catch (error) {
            console.log("appwrite services :: config :: deleteFile :: error",error);
            return false;
        }
    }

    getFilePreview(fileId){
        return this.storage.getFilePreview({
            bucketId: conf.appwriteBucketId,
            fileId,
        })
    }
}

const service = new Service();
export default service