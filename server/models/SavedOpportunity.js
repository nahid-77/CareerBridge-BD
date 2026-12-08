import mongoose from 'mongoose';
const savedSchema=new mongoose.Schema({student:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},opportunity:{type:mongoose.Schema.Types.ObjectId,ref:'Opportunity',required:true}},{timestamps:true});
savedSchema.index({student:1,opportunity:1},{unique:true});
export default mongoose.model('SavedOpportunity',savedSchema);
