import conf from '../conf/conf'
import { Client, Account, ID } from "appwrite";

export class AuthService{
    client = new Client()
    account;
    constructor(){
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId);
        
        this.account = new Account(this.client);
    }

    /*hum sirph documentation vaale tareeke se directly account bana sakte the,lekin humne ek method banake uske andar documentation 
    vala tareeka use kiya kyunki agar kabhi appwrite band ho gaya ya phir hum khudka backend use kar rhe hain, toh phir hume baaki
    codebase mai jaake har jagah change karna padega, lekin agar humne isse ek function mai wrap kiya hua hai toh agar function ke
    andar ki working baadme kabhi change bhi hoti hai tab bhi baaki code-base mai toh ye he function he call hoga, internally 
    usme kya ho rha hai usse call karne vaali jagah toh kuch change nhi karna padega */
    
    async createAccount({email, password, name}){
        try {
            const userAccount = await this.account.create(ID.unique(), email, password, name);
            if(userAccount){
                return this.login({email,password});
            }
            else{
                return userAccount;
            }
        } 
        catch (error) {
            throw error;    
        }
    }

    async login({email,password}){
        try {
            return await this.account.createEmailPasswordSession(email, password);
        }
        catch (error) {
            throw error;    
        }
    }

    async getCurrentUser(){
        try {
            return await this.account.get();
        } 
        catch (error) {
            console.log("Appwrite service :: getCurrentUser :: error",error);    
        }

        return null; 
    }

    async logout(){
        try {
            await this.account.deleteSessions();
        } 
        catch (error) {
            console.log("Appwrite service :: logout :: error",error)    
        }
    }
}

const authService= new AuthService();

export default authService