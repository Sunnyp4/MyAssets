import { Router } from 'express';
import { fetchLicenseType,fetchConditions,fetchCategories,getUsers,savePhysicalAssets,saveDigitalAssets,getAssetsCount ,fetchPlatforms,fetchAssetDetail,saveEditedDetails,validateBarcodes,fetchLocations,getReplacementAsset,saveHistory,viewHistory} from '../controller/userController';

const router = Router();


router.post('/login', getUsers);
router.post('/categories', fetchCategories);
router.get('/conditions', fetchConditions);
router.get('/locations', fetchLocations);
router.get('/licensetype', fetchLicenseType);
router.post('/savePhyAssets', savePhysicalAssets);
router.post('/saveDigAssets', saveDigitalAssets);
router.get('/countasset',getAssetsCount)
router.get('/platform',fetchPlatforms)
router.get('/assetDetail/:id',fetchAssetDetail)
router.post('/editAssets',saveEditedDetails)
router.post('/validatebarcode',validateBarcodes)
router.post('/replacement',getReplacementAsset)
router.post('/savehistory',saveHistory)
router.get('/assets/:id/history',viewHistory)

export default router;
