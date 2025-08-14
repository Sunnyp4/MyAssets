
import { db } from '../config/db';
interface User {
  id: number;
  name: string;
  email: string;
  password: string;
}

export const getCategories = (assetValue: string): Promise<any[]> => {
  return new Promise((resolve, reject) => {
    const query = 'SELECT * FROM categories where assetVal=?'
    db.query(query, [assetValue], (err, results) => {
      if (err) return reject(err);
      resolve(results as any[]);
    });
  });
};
export const getConditions = (): Promise<any[]> => {
  return new Promise((resolve, reject) => {
    db.query('SELECT * FROM conditions', (err, results) => {
      if (err) return reject(err);
      resolve(results as any[]);
    });
  });
};
export const getReplacementAssetDetail = (asset: any): Promise<any[]> => {
  return new Promise((resolve, reject) => {
    if (asset.asset_type === 'digital') {
      const digitalQuery = `
        SELECT 
          assets.id,
          assets.asset_type AS type,
          assets.asset_name AS name,
          assets.purchase_price AS purchasePrice,
          categories.name AS categoryName,
          das.assigned_to AS assignedTo,
          assets.status,
          das.license_key AS licenseKey,
          licensetype.name AS licenseType,
          das.max_users AS maxUsers,
          das.platform AS platform,
          das.license_expiry AS licenseExpiry,
          das.version AS version,
          das.location
        FROM assets
        INNER JOIN digital_assets AS das ON assets.id = das.asset_id
        INNER JOIN categories ON assets.category_id = categories.id
        INNER JOIN licensetype ON das.license_type = licensetype.id
        WHERE assets.asset_type = ? AND assets.asset_name = ? AND assets.category_id = ?
      `;
      const params = [asset.asset_type, asset.asset_name, asset.categoryid];

      db.query(digitalQuery, params, (err:any, results:any) => {
        if (err) return reject(err);
        resolve([{ ...asset, ...(results[0] || {}) }]); // fixed spreading
      });

    } else if (asset.asset_type === 'physical') {
      const updatePhysicalQuery = `
        UPDATE physical_assets SET location = ?, assigned_to = ? WHERE asset_id = ?
      `;

      db.query(updatePhysicalQuery, ['', '', asset.id], (err) => {
        if (err) return reject(err);

        const updateAssetStatusQuery = `UPDATE assets SET status = ? WHERE id = ?`;
        db.query(updateAssetStatusQuery, ['4', asset.id], (err) => {
          if (err) return reject(err);

          const physicalQuery = `
            SELECT 
              assets.id,
              assets.asset_type AS type,
              assets.asset_name AS name,
              categories.name AS categoryName,
              assets.purchase_price AS purchasePrice,
              assets.status,
              pas.current_value AS currentValue,
              pas.serial_number AS serialNumber,
              conditions.name AS conditionName,
              pas.warranty_start AS warrantyStart,
              pas.warranty_end AS warrantyEnd,
              pas.model,
              assets.purchase_date
            FROM assets 
            INNER JOIN physical_assets AS pas ON assets.id = pas.asset_id 
            INNER JOIN categories ON assets.category_id = categories.id 
            INNER JOIN conditions ON pas.condition_id = conditions.id 
            WHERE assets.id = ?
          `;

          db.query(physicalQuery, [asset.newId], (err:any, physicalResults:any) => {
            if (err) return reject(err);
            if (!physicalResults.length) return resolve([asset]);

            const newAsset = physicalResults[0];

            db.query(updatePhysicalQuery, [asset.location, asset.assignedTo, newAsset.id], (err) => {
              if (err) return reject(err);
              resolve([{ ...newAsset }]);
            });
          });
        });
      });

    } else {
      resolve([asset]); // fallback
    }
  });
};


export const getPlatform = (): Promise<any[]> => {
  return new Promise((resolve, reject) => {
    db.query('SELECT * FROM platform', (err, results) => {
      if (err) return reject(err);
      resolve(results as any[]);
    });
  });
};
export const getLocations = (): Promise<any[]> => {
  return new Promise((resolve, reject) => {
    db.query('SELECT * FROM location', (err, results) => {
      if (err) return reject(err);
      resolve(results as any[]);
    });
  });
};
export const getAssetDetail = (id: number): Promise<any[]> => {
  return new Promise((resolve, reject) => {
    const assetQuery = `
      SELECT * FROM assets WHERE id = ?
    `;

    db.query(assetQuery, [id], (err, assetResults) => {
      if (err) return reject(err);

      const assets = assetResults as any[];

      // If no asset found
      if (assets.length === 0) return resolve([]);

      const asset = assets[0];

      if (asset.asset_type === 'digital') {
        const digitalQuery = `
          select assets.id,assets.asset_type as type,assets.asset_name as name ,assets.purchase_price as purchasePrice,categories.name as categoryName,das.assigned_to as assignedTo,assets.status, das.license_key as licenseKey,licensetype.name as licenseType,das.max_users as maxUsers,das.platform as platform,das.license_expiry as licenseExpiry, das.version as version, das.location from assets INNER JOIN digital_assets as das on assets.id=das.asset_id INNER JOIN categories on assets.category_id=categories.id INNER JOIN licensetype on das.license_type=licensetype.id WHERE asset_id = ?
        `;
        db.query(digitalQuery, [id], (err, digitalResults) => {
          if (err) return reject(err);
          const res = digitalResults as any[]
          resolve([{ ...asset, ...res[0] }] as any[]); // Merge both objects
        });
      } else if (asset.asset_type === 'physical') {
        const physicalQuery = `
  SELECT 
    assets.id,
    assets.asset_type AS type,
    assets.asset_name AS name,
    categories.name AS categoryName,
    pas.assigned_to AS assignedTo,
    assets.purchase_price AS purchasePrice,
    pas.location,
    assets.status,
    pas.current_value AS currentValue,
    pas.serial_number AS serialNumber,
    conditions.name AS conditionName,
    pas.warranty_start AS warrantyStart,
    pas.warranty_end AS warrantyEnd,
    pas.model
  FROM assets 
  INNER JOIN physical_assets AS pas ON assets.id = pas.asset_id 
  INNER JOIN categories ON assets.category_id = categories.id 
  INNER JOIN conditions ON pas.condition_id = conditions.id 
  WHERE pas.asset_id = ?
`;
        ;

        db.query(physicalQuery, [id], (err, physicalResults) => {
          if (err) return reject(err);
          const res = physicalResults as any[]
          resolve([{ ...asset, ...res[0] }]); // Merge both objects
        });
      } else {
        // asset_type is unknown or missing
        resolve([asset]);
      }
    });
  });
};


export const getLicenseType = (): Promise<any[]> => {
  return new Promise((resolve, reject) => {
    db.query('SELECT * FROM licensetype', (err, results) => {
      if (err) return reject(err);
      resolve(results as any[]);
    });
  });
};
export const getUser = (email: string, password: string): Promise<User | null> => {
  return new Promise((resolve, reject) => {
    const query = 'SELECT * FROM users WHERE email = ?';
    db.query(query, [email], (err, results) => {
      if (err) {
        return reject(err)
      }
      const rows = results as any[];
      if (!rows.length) {
        return resolve(null)
      }
      resolve(rows[0])

    })
  })
};

export const insertPhysicalAsset = (asset: any): Promise<void> => {
  return new Promise((resolve, reject) => {

    console.log('asset', asset)
    db.beginTransaction((err: any) => {
      if (err) return reject(err);

      // Step 1: Insert into assets
      const assetQuery = `
        INSERT INTO assets (
          asset_type, asset_name, category_id, description,
          purchase_date, purchase_price, vendor_name,tags,created_at,updated_at,created_by,updated_by,status
        ) VALUES (?, ?, ?, ?, ?, ?, ?,?,?,?,?,?,?)
      `;
      const assetParams = [
        asset.assettype,
        asset.assetName,
        asset.categoryid,
        asset.description,
        asset.purchaseDate,
        asset.purchaseprice,
        asset.vendorName, asset.tags, asset.createdAt, asset.updatedAt, asset.createdBy, asset.updatedBy, asset.status
      ];

      db.query(assetQuery, assetParams, (err: any, result: any) => {
        if (err) return db.rollback(() => reject(err));

        const assetId = result.insertId;
        console.log('aseeet', assetId)
        // Step 2: Insert into physical_assets
        const physicalQuery = `
          INSERT INTO physical_assets (
            asset_id, serial_number, model, location,
            condition_id, assigned_to,depreciation_period,warranty_start,warranty_end,current_value
          ) VALUES (?, ?, ?, ?, ?, ?, ?,?,?,?)
        `;
        const physicalParams = [
          assetId,
          asset.serialNumber,
          asset.model,
          asset.location,
          asset.conditionid,
          asset.assignedTo, asset.depreciationPeriod, asset.warrantyStart, asset.warrantyEnd, asset.currentValue
        ];

        db.query(physicalQuery, physicalParams, (err: any) => {
          if (err) return db.rollback(() => reject(err));

          db.commit((err: any) => {
            if (err) return db.rollback(() => reject(err));
            resolve();
          });
        });
      });
    });
  });
};
export const insertDigitalAsset = (asset: any): Promise<void> => {
  return new Promise((resolve, reject) => {


    db.beginTransaction((err: any) => {
      if (err) return reject(err);

      // Step 1: Insert into assets
      const assetQuery = `
        INSERT INTO assets (
          asset_type, asset_name, category_id, description,
          purchase_date, purchase_price, vendor_name,tags,created_at,updated_at,created_by,updated_by,status
        ) VALUES (?, ?, ?, ?, ?, ?, ?,?,?,?,?,?,?)
      `;
      const assetParams = [
        asset.assettype,
        asset.assetName,
        asset.categoryid,
        asset.description,
        asset.purchaseDate,
        asset.purchaseprice,
        asset.vendorName, asset.tags, asset.createdAt, asset.updatedAt, asset.createdBy, asset.updatedBy, asset.status
      ];

      db.query(assetQuery, assetParams, (err: any, result: any) => {
        if (err) return db.rollback(() => reject(err));

        const assetId = result.insertId;
        console.log('aseeet', assetId)
        // Step 2: Insert into physical_assets
        const physicalQuery = `
          INSERT INTO digital_assets (
            asset_id, license_type, license_key, license_expiry,
            max_users, assigned_to,version,platform,location
          ) VALUES (?, ?, ?, ?, ?, ?, ?,?,?)
        `;
        const physicalParams = [
          assetId,
          asset.licenseType, asset.licenseKey,
          asset.licenseExpiry,
          asset.maxUsers,
          asset.assignedTo, asset.version, asset.platform, asset.location
        ];

        db.query(physicalQuery, physicalParams, (err: any) => {
          if (err) return db.rollback(() => reject(err));

          db.commit((err: any) => {
            if (err) return db.rollback(() => reject(err));
            resolve();
          });
        });
      });
    });
  });
};
export const validateAsset = (asset: any): Promise<void> => {
  return new Promise((resolve, reject) => {
    console.log('assetsssss', asset);
    const query = `INSERT INTO validate (
      barcode_id, validated_by, validated_at
    ) VALUES (?, ?, ?)`;

    const params = [asset.barcodeId, asset.validatedBy, asset.validatedAt];

    db.query(query, params, (err) => {
      if (err) return reject(err);
      resolve();
    });
  });
};

export const updateAsset = (id: number, asset: any): Promise<void> => {
  return new Promise((resolve, reject) => {
    console.log('assetsssss', asset)
    db.beginTransaction((err: any) => {
      if (err) return reject(err);

      // Step 1: Update assets table
      const assetQuery = `
        UPDATE assets
       SET category_id = ?, updated_by = ?, status = ?,updated_at=?,vendor_name=?
        WHERE id = ?
      `;
      const assetParams = [
        asset.category_id,
        asset.updatedBy,
        asset.status,
        asset.updatedAt,
        asset.vendor,
        id
      ];

      if (asset.asset_type === 'digital') {
        db.query(assetQuery, assetParams, (err: any) => {
          if (err) return db.rollback(() => reject(err));

          // Step 2: Update digital_assets table
          const digitalQuery = `
          UPDATE digital_assets
          SET license_type = ?, license_key = ?,
              max_users = ?, version = ?,location=?,assigned_to=?
          WHERE asset_id = ?
        `;
          const digitalParams = [
            asset.licenseType,
            asset.licenseKey,
            asset.maxUsers,
            asset.version,
            asset.location,
            asset.assignedTo,
            id
          ];

          db.query(digitalQuery, digitalParams, (err: any) => {
            if (err) return db.rollback(() => reject(err));

            db.commit((err: any) => {
              if (err) return db.rollback(() => reject(err));
              resolve();
            });
          });
        });
      }
      else {
        db.query(assetQuery, assetParams, (err: any) => {
          if (err) return db.rollback(() => reject(err));

          // Step 2: Update digital_assets table
          const digitalQuery = `
          UPDATE physical_assets
          SET serial_number = ?, model = ?,
              condition_id = ?,location=?,assigned_to=?
          WHERE asset_id = ?
        `;
          const digitalParams = [
            asset.serialNumber,
            asset.model,
            asset.conditionid,
            asset.location,
            asset.assignedTo,
            id
          ];

          db.query(digitalQuery, digitalParams, (err: any) => {
            if (err) return db.rollback(() => reject(err));

            db.commit((err: any) => {
              if (err) return db.rollback(() => reject(err));
              resolve();
            });
          });
        });
      }
    });
  });
};


export const physicalAssets = async (): Promise<any> => {

  const query = `SELECT 
  assets.id,
  assets.asset_type AS type,
  assets.asset_name AS name,
  categories.name AS categoryName,
  pas.assigned_to AS assignedTo,
  assets.purchase_price AS purchasePrice,
  pas.location,
  assets.status,
  pas.current_value AS currentValue,
  validate.id AS validateId
FROM assets
INNER JOIN physical_assets AS pas ON assets.id = pas.asset_id
INNER JOIN categories ON assets.category_id = categories.id
LEFT JOIN validate ON validate.barcode_id = pas.asset_id
`

  return new Promise((resolve, reject) => {
    db.query(query, (err, results) => {
      if (err) return reject(err);
      console.log('results>>>>', results)
      resolve(results);
    });
  });
};
export const digitalAssets = async (): Promise<any> => {

  const query = `SELECT 
  assets.id,
  assets.asset_type AS type,
  assets.asset_name AS name,
  assets.purchase_price AS purchasePrice,
  categories.name AS categoryName,
  das.assigned_to AS assignedTo,
  assets.status,
  das.license_expiry AS licenseExpiry,
  validate.id AS validateId
FROM assets
INNER JOIN digital_assets AS das ON assets.id = das.asset_id
INNER JOIN categories ON assets.category_id = categories.id
LEFT JOIN validate ON validate.barcode_id = das.asset_id
`

  return new Promise((resolve, reject) => {
    db.query(query, (err, results) => {
      if (err) return reject(err);
      resolve(results);
    });
  });
};
export const insertHistory = (asset: any): Promise<void> => {
   return new Promise((resolve, reject) => {
    const query=`Insert INTO asset_history(asset_id, action, performed_by, details) VALUES(?, ?, ?, ?)`
    db.query(query,[asset.id,asset.action,asset.performedBy,asset.details],(error:any,result)=>{
       if (error) return reject(error);

         resolve()
    })
   })
}
export const getHistoryDetail = (id:number): Promise<any[]> => {
  return new Promise((resolve, reject) => {
    const query = 'SELECT * FROM asset_history WHERE asset_id = ? ORDER BY created_at DESC';
    db.query(query,[id], (err, results) => {
      if (err) return reject(err);
      resolve(results as any[]);
    });
  });
};


