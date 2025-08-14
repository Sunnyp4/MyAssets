import { Request, Response } from 'express';
import { getCategories,getUser,getConditions,getLicenseType,insertPhysicalAsset,insertDigitalAsset ,physicalAssets,digitalAssets,getPlatform,getAssetDetail,updateAsset,validateAsset,getLocations, getReplacementAssetDetail, insertHistory, getHistoryDetail} from '../models/userModels';
import bcrypt from 'bcrypt';
import { match } from 'assert';
import {generateToken} from '../util/jwt'
import{error,message}from '../util/constant'

export const fetchLicenseType = async (req: Request, res: Response) => {
  try {
    const users = await getLicenseType(); // call async DB function
    res.json(users); // send data as JSON
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};
export const fetchConditions = async (req: Request, res: Response) => {
  try {
    const users = await getConditions(); // call async DB function
    res.json(users); // send data as JSON
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};
export const fetchCategories = async (req: Request, res: Response) => {
  try {
    const assetValue=req.body.assetValue
    const users = await getCategories(assetValue); // call async DB function
    res.json(users); // send data as JSON
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};
export const fetchPlatforms = async (req: Request, res: Response) => {
  try {
   
    const users = await getPlatform(); // call async DB function
    res.json(users); // send data as JSON
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};
export const fetchLocations = async (req: Request, res: Response) => {
  try {
   
    const users = await getLocations(); // call async DB function
    res.json(users); // send data as JSON
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};
export const fetchAssetDetail = async (req: Request, res: Response) => {
  try {
   const id = Number(req.params.id); 
   
    const users = await getAssetDetail(id); 
    console.log('reslutttt',users,id)// call async DB function
    res.json(users); // send data as JSON
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};
export const viewHistory = async (req: Request, res: Response) => {
  try {
   const id = Number(req.params.id); 
   
    const users = await getHistoryDetail(id); 
    console.log('resluttt????????',users,id)// call async DB function
    res.json(users); // send data as JSON
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};
export const getUsers = async(req: Request, res: Response) => {
  try{
    const {email,password}=req.body;
    const user=await getUser(email,password)
  if(!user){
     return res.status(404).json({ message: error.USER_NOT_FOUND });
  }

  const isMatch= await bcrypt.compare(password,user.password)
  if(!isMatch){
    return res.status(404).json({ message: error.INALID_CREDENTIALS });
  }
const token =generateToken(user.id)
res.status(200).json({message:message.LOGIN_SUCCESS,token,user:user})
  }
  catch(error:any){
    res.status(400).json({ error: error.message });
  }
};
export const savePhysicalAssets = async (req: Request, res: Response) => {
  try {
    const assetObj=req.body
   
    await insertPhysicalAsset(assetObj); // call async DB function
    res.status(200).json({ message:'Data saved successfuly' });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};
export const saveHistory = async (req: Request, res: Response) => {
  try {
    const assetObj=req.body
   
    await insertHistory(assetObj); // call async DB function
    res.status(200).json({ message:'history saved successfuly' });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};
export const getReplacementAsset = async (req: Request, res: Response) => {
  try {
    const assetObj=req.body
   
    let result= await getReplacementAssetDetail(assetObj);
    console.log('result>>>>',result) // call async DB function
    res.status(200).json({ message:'asset Replaced successfuly',data:result });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};
export const saveEditedDetails = async (req: Request, res: Response) => {
  try {
    const {assetObj,id}=req.body

   
    await updateAsset(id,assetObj); // call async DB function
    res.status(200).json({ message:'Data saved successfuly' });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};
export const validateBarcodes = async (req: Request, res: Response) => {
  try {
    const assetObj=req.body
    

   
    await validateAsset(assetObj); // call async DB function
    res.status(200).json({ message:'Data saved successfuly' });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};
export const saveDigitalAssets = async (req: Request, res: Response) => {
  try {
    const assetObj=req.body
   
    await insertDigitalAsset(assetObj); // call async DB function
    res.status(200).json({ message:'Data saved successfuly' });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};

export const getAssetsCount=async(req:Request,res:Response)=>{
  try{
  const getphyAssetData= await physicalAssets();
  const getDigiAssetData= await digitalAssets();

    res.status(200).json([...getDigiAssetData,...getphyAssetData])
  }
  catch(error:any){
     res.status(500).json({ error: error.message });
  }
}

