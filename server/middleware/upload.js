import multer from 'multer';
import path from 'path';
import fs from 'fs';
const dir='uploads';if(!fs.existsSync(dir))fs.mkdirSync(dir,{recursive:true});
const storage=multer.diskStorage({destination:dir,filename:(req,file,cb)=>cb(null,`${req.user._id}-${Date.now()}${path.extname(file.originalname).toLowerCase()}`)});
export const resumeUpload=multer({storage,limits:{fileSize:5*1024*1024},fileFilter:(req,file,cb)=>file.mimetype==='application/pdf'?cb(null,true):cb(new Error('Only PDF resumes are allowed'))});
