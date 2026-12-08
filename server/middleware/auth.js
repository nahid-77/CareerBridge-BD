import jwt from 'jsonwebtoken';
import User from '../models/User.js';
export const protect=async(req,res,next)=>{try{const token=req.headers.authorization?.startsWith('Bearer ')&&req.headers.authorization.split(' ')[1];if(!token)return res.status(401).json({message:'Authentication required'});const decoded=jwt.verify(token,process.env.JWT_SECRET);const user=await User.findById(decoded.id).select('+password');if(!user||!user.isActive)return res.status(401).json({message:'Invalid or inactive account'});req.user=user;next()}catch{res.status(401).json({message:'Authentication required'})}};
export const authorize=(...roles)=>(req,res,next)=>roles.includes(req.user.role)?next():res.status(403).json({message:'You do not have permission to perform this action'});
