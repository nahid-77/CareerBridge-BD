import mongoose from 'mongoose';
const applicationSchema=new mongoose.Schema({student:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},opportunity:{type:mongoose.Schema.Types.ObjectId,ref:'Opportunity',required:true},status:{type:String,enum:['Submitted','Under Review','Shortlisted','Interview','Selected','Rejected'],default:'Submitted'},coverLetter:String,reviewNote:String},{timestamps:true});
applicationSchema.index({student:1,opportunity:1},{unique:true});
export default mongoose.model('Application',applicationSchema);
