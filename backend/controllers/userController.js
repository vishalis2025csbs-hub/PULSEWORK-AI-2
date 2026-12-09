import User from "../models/User.js";
export const getUsers = async (_req,res,next) => { try { res.json(await User.find().sort({createdAt:-1})); } catch(e){next(e);} };
export const getUser = async (req,res,next) => { try { const item=await User.findById(req.params.id); if(!item)return res.status(404).json({message:"User not found"}); res.json(item); } catch(e){next(e);} };
export const createUser = async (req,res,next) => { try { const item=await User.create(req.body); res.status(201).json(item); } catch(e){ if(e.code===11000)return res.status(409).json({message:"Email already exists"}); next(e); } };
export const updateUser = async (req,res,next) => { try { const item=await User.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true}); if(!item)return res.status(404).json({message:"User not found"}); res.json(item); } catch(e){next(e);} };
export const deleteUser = async (req,res,next) => { try { const item=await User.findByIdAndDelete(req.params.id); if(!item)return res.status(404).json({message:"User not found"}); res.json({success:true,message:"User deleted"}); } catch(e){next(e);} };
