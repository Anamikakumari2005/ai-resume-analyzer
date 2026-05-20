const ResumeModel = require('../Models/resume');
const multer = require('multer');
const path = require('path');
const fs = require('fs'); // ✅ yeh hona chahiye
const {  CohereClient } = require('cohere-ai');
const { PDFParse } = require('pdf-parse');

const cohere = new CohereClient({
    token: "oLfl0iy02bVvkP5XztjUMuY1UY3Q4ket1GzWXXvy",
});



exports.addResume = async (req,res) => {
    try {
        const {job_desc,user} = req.body;

        async function run() { 
	const parser = new PDFParse({ url: req.file.path });

	const result = await parser.getText();
	console.log(result.text);
const prompt = `
 you are a resume screeing assistant.
 compare the following resume text with the provided job Description (JD) and give a match score (0-100) and feedback.

 Resume:
 ${result.text}

 job Description:
 ${job_desc}

 return the score amd a brief explanation in this format:
 Score:xx
 Reason:....

` 
;
const response = await cohere.chat({
  model: 'command-a-03-2025',
  message: prompt,
});
const text = response.text;
// let resultans = response.generations[0].text;
console.log(text);

const match = text.match(/Score:\s*(\d+)/)
const score = match? parseInt(match[1],10) : null;

const resonematch = text.match(/Reason:\s*([\s\S]*)/);
const reason = resonematch? resonematch[1].trim() : null;

console.log(score)
console.log(reason)

const newresume = new ResumeModel({
    user,
    resume_name:req.file.originalname,
    job_desc,
    score:score,
    feedback:reason 
});

await newresume.save();
fs.unlink(req.file.path, (err) => {
  if (err) console.error("File delete error:", err);
});
res.status(200).json({message:"your analysis are ready", data:newresume});

} 

run();
        
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};

exports.getAllResumeForUser = async (req, res) => {
    try {
        const { user } = req.params;
        let resumes = await ResumeModel
                            .find({ user: user })
                            .sort({ createdAt: -1 });
        return res.status(200).json({ 
            message: "fetch your resumes", 
            resumes: resumes 
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
} 

exports.getResumeForAdmin = async (req, res) => {
    try {
        let resumes = await ResumeModel.find({}).sort({ createdAt: -1 }).populate('user');
        return res.status(200).json({ message: "fetch your resumes", resumes: resumes });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: 'Server error', message: err.message });
    }
}