import Task from "../models/Task.js";
export const getTasks = async (_req,res,next) => { try { res.json(await Task.find().populate("assignedTo","name email").sort({createdAt:-1})); } catch(e){next(e);} };
export const getTask = async (req,res,next) => { try { const item=await Task.findById(req.params.id).populate("assignedTo","name email"); if(!item)return res.status(404).json({message:"Task not found"}); res.json(item); } catch(e){next(e);} };
export const createTask = async (req,res,next) => { try { const item=await Task.create(req.body); res.status(201).json(item); } catch(e){next(e);} };
export const updateTask = async (req,res,next) => { try { const item=await Task.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true}).populate("assignedTo","name email"); if(!item)return res.status(404).json({message:"Task not found"}); res.json(item); } catch(e){next(e);} };
export const deleteTask = async (req,res,next) => { try { const item=await Task.findByIdAndDelete(req.params.id); if(!item)return res.status(404).json({message:"Task not found"}); res.json({success:true,message:"Task deleted"}); } catch(e){next(e);} };
