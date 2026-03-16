const ResumeModel = require('../Models/Resume');
const multer = require("multer");
const pdfParse = require("pdf-parse-new");
const path = require("path");
const {CohereClient} = require("cohere-ai");
const cohere = new CohereClient({
    token : "kT7sqvEEQsTYscvHeFTNP53xBhVbrFmsvxkdm547",
})

exports.addResume = async(req,res)=>{
    try{
        const {job_desc , user } = req.body;
        // console.log(req.file);
        // console.log(job_desc,user);
        const pdfbuffer = req.file.buffer || null
        const pathdata = req.file.path;
        const fs = require("fs");
        const databuffer = fs.readFileSync(pathdata);
        const pdfdata= await pdfParse(databuffer);
        const prompt = `
        You are a resume screening assistant .
        Compare the following resume text with the provided Job Description(JD) and 
        give the match score (0-100) and feedback.
        
        Resume: ${pdfdata.text}
        
        Job description: ${job_desc}
        Return the Score and a brief explanation in this format:
        Score:XX
        Reason: ....
        `
        
        ;

        const response = await cohere.chat({
            model : "command-r-08-2024",
            message : prompt,
            max_tokens : 100,
            temperature : 0.7
        }); 

        // console.log(response.text);
        const textResponse = response.text;
        const match = textResponse.match(/Score:\s*(\d+)/);
        const score = match ? parseInt(match[1],10) : null;

        const reasonmatch = textResponse.match(/Reason:\s*([\s\S]*)/);
        const reason = reasonmatch ? reasonmatch[1].trim() : null;

        const newresume = new ResumeModel({
            user,
            resume_name : req.file.originalname,
            job_desc,
            score,
            feedback : reason
        })
        await newresume.save();
        fs.unlinkSync(pathdata);
        res.status(200).json({message:"You Analysis is ready" , data : newresume})
        
        
    }catch(err){
        console.log(err);
        res.status(500).json({error:"server error" , message:err.message})
        
    }
}

exports.getallresume = async(req,res)=>{
    try{
        const {user} = req.params;
        let resume = await ResumeModel.find({user : user}).sort({createdAt : -1}).populate('user')
        res.status(200).json({message:"Your previous History" , resume : resume})

    }catch(err){
        console.log(err);
        res.status(500).json({error:"server error" , message:err.message})
    }
}

exports.getresumeAdmin = async(req,res)=>{
    try{
        let resume = await ResumeModel.find({}).sort({createdAt : -1}).populate('user')
        res.status(200).json({message:"Fetched All History" , resume : resume})


    }catch(err){
        console.log(err);
        res.status(500).json({error:"server error" , message:err.message})
    }
}