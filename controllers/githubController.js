const {
 getGithubProfile
} = require("../services/githubService");

const {
 saveProfile
} = require("../models/profileModel");

const analyzeProfile = async(req,res)=>{

 try{

   const username = req.params.username;

   const profile =
      await getGithubProfile(username);

   const githubScore =
      profile.public_repos * 2 +
      profile.followers +
      profile.public_gists * 3;

   let level = "Beginner";

   if(githubScore > 500){
      level = "Advanced";
   }
   else if(githubScore > 100){
      level = "Intermediate";
   }

   const data = {
      username: profile.login,
      name: profile.name,
      followers: profile.followers,
      following: profile.following,
      public_repos: profile.public_repos,
      public_gists: profile.public_gists,
      github_score: githubScore,
      developer_level: level
   };

   saveProfile(data,(err)=>{

      if(err){
         return res.status(500)
         .json(err);
      }

      res.json(data);
   });

 }
 catch(error){

   res.status(500).json({
      message:"Error"
   });

 }

};
const {
 getAllProfiles,
 getProfileByUsername
} = require("../models/profileModel");
const fetchAllProfiles = (req,res)=>{

 getAllProfiles((err,result)=>{

   if(err){
      return res.status(500).json(err);
   }

   res.json(result);
 });

};
const fetchSingleProfile = (
 req,
 res
)=>{

 const username =
 req.params.username;

 getProfileByUsername(
   username,
   (err,result)=>{

     if(err){
       return res.status(500)
       .json(err);
     }

     res.json(result);
   }
 );

};
module.exports = {
 analyzeProfile,
 fetchAllProfiles,
 fetchSingleProfile
};