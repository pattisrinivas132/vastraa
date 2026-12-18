-- Idempotent seed from reconciliation.json. Existing production edits win on re-run.
--> statement-breakpoint
INSERT OR IGNORE INTO managed_products(id,sku,name,category,price,stock,status,description,sizes_json,image_asset_id,image_public_id,image_url,created_at,updated_at) VALUES('bone-tee','VC-bone-tee','Heavyweight tee · Bone','T-shirts',3999,NULL,'Active','240 gsm organic cotton with tonal embroidery on the chest.','["XS","S","M","L","XL"]','d9757455543e9ffc01ac78ba8706dd7e','vastraa39-097','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493656/vastraa39-097.webp',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('d9757455543e9ffc01ac78ba8706dd7e','vastraa39-097','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493656/vastraa39-097.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('bone-tee','d9757455543e9ffc01ac78ba8706dd7e',0,1);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('dc052d93ebda07b2f096eed425c49d96','vastraa39-096','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493655/vastraa39-096.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('bone-tee','dc052d93ebda07b2f096eed425c49d96',1,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('af9fbcff9113e2b46d76de23f9c6cf48','vastraa39-098','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493659/vastraa39-098.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('bone-tee','af9fbcff9113e2b46d76de23f9c6cf48',2,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_products(id,sku,name,category,price,stock,status,description,sizes_json,image_asset_id,image_public_id,image_url,created_at,updated_at) VALUES('cc-graphic','VC-cc-graphic','Graphic tee · Ink','T-shirts',4299,NULL,'Active','Black tee with a wordmark printed front and back.','["XS","S","M","L","XL"]','4a30cfbf8333b60442303922b9f40747','vastraa39-106','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493661/vastraa39-106.webp',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('4a30cfbf8333b60442303922b9f40747','vastraa39-106','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493661/vastraa39-106.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('cc-graphic','4a30cfbf8333b60442303922b9f40747',0,1);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('2d7c6a1623cf64adb69f8cd3f7de56f0','vastraa39-105','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493668/vastraa39-105.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('cc-graphic','2d7c6a1623cf64adb69f8cd3f7de56f0',1,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('ca78379957ca4427da003fbcfd42bd05','vastraa39-107','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493662/vastraa39-107.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('cc-graphic','ca78379957ca4427da003fbcfd42bd05',2,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_products(id,sku,name,category,price,stock,status,description,sizes_json,image_asset_id,image_public_id,image_url,created_at,updated_at) VALUES('oxford-sky','VC-oxford-sky','Oxford shirt · Sky','Shirts',6199,NULL,'Active','Pale sky oxford with a button-down collar and small embroidered detailing.','["XS","S","M","L","XL"]','de938d057081d3fea0aa1a299db57af4','vastraa39-118','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493672/vastraa39-118.webp',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('de938d057081d3fea0aa1a299db57af4','vastraa39-118','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493672/vastraa39-118.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('oxford-sky','de938d057081d3fea0aa1a299db57af4',0,1);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('2a01f7581e0f6d53fa16a743d49f82ff','vastraa39-117','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493673/vastraa39-117.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('oxford-sky','2a01f7581e0f6d53fa16a743d49f82ff',1,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('3d1f9fb07ba2bdcf14b574d51fca4de3','vastraa39-119','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493668/vastraa39-119.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('oxford-sky','3d1f9fb07ba2bdcf14b574d51fca4de3',2,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_products(id,sku,name,category,price,stock,status,description,sizes_json,image_asset_id,image_public_id,image_url,created_at,updated_at) VALUES('hoodie-heather','VC-hoodie-heather','Hoodie · Heather','Layers',7299,NULL,'Active','Heather fleece hoodie with a wordmark across the chest.','["XS","S","M","L","XL"]','b8539140685151f3fbffdc0994f301df','vastraa39-112','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493667/vastraa39-112.webp',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('b8539140685151f3fbffdc0994f301df','vastraa39-112','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493667/vastraa39-112.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('hoodie-heather','b8539140685151f3fbffdc0994f301df',0,1);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('cd5dedc22eff2d3484c53f265651dfde','vastraa39-111','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493667/vastraa39-111.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('hoodie-heather','cd5dedc22eff2d3484c53f265651dfde',1,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('d7a787794378f01c5a4b863d90f8d8bd','vastraa39-113','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493665/vastraa39-113.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('hoodie-heather','d7a787794378f01c5a4b863d90f8d8bd',2,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_products(id,sku,name,category,price,stock,status,description,sizes_json,image_asset_id,image_public_id,image_url,created_at,updated_at) VALUES('polo-forest','VC-polo-forest','Piqué polo · Forest','Shirts',5199,NULL,'Active','Forest piqué polo with bone embroidery on the chest.','["XS","S","M","L","XL"]','d74fdcb9dd84010861fa0cd9453ceb2a','vastraa39-121','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493669/vastraa39-121.webp',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('d74fdcb9dd84010861fa0cd9453ceb2a','vastraa39-121','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493669/vastraa39-121.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('polo-forest','d74fdcb9dd84010861fa0cd9453ceb2a',0,1);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('e0616ab74102ed3a3df81f132de82423','vastraa39-120','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493669/vastraa39-120.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('polo-forest','e0616ab74102ed3a3df81f132de82423',1,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('7dd81aab997d6f2ca5e3d581413b3662','vastraa39-122','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493670/vastraa39-122.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('polo-forest','7dd81aab997d6f2ca5e3d581413b3662',2,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_products(id,sku,name,category,price,stock,status,description,sizes_json,image_asset_id,image_public_id,image_url,created_at,updated_at) VALUES('henley-brick','VC-henley-brick','Henley · Brick','Shirts',4699,NULL,'Active','Dusty brick henley with a three-button placket.','["XS","S","M","L","XL"]','3f0f3d611b3b0eab9cf77492944d7a8f','vastraa39-109','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493663/vastraa39-109.webp',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('3f0f3d611b3b0eab9cf77492944d7a8f','vastraa39-109','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493663/vastraa39-109.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('henley-brick','3f0f3d611b3b0eab9cf77492944d7a8f',0,1);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('58e8c6b0ee008597e0a30604c997d2c0','vastraa39-108','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493663/vastraa39-108.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('henley-brick','58e8c6b0ee008597e0a30604c997d2c0',1,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('7bc8c81ef87733734898af00bb56e7db','vastraa39-110','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493664/vastraa39-110.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('henley-brick','7bc8c81ef87733734898af00bb56e7db',2,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_products(id,sku,name,category,price,stock,status,description,sizes_json,image_asset_id,image_public_id,image_url,created_at,updated_at) VALUES('breton','VC-breton','Breton long sleeve','T-shirts',4899,NULL,'Active','Classic ink-and-bone Breton stripe with a boat neck.','["XS","S","M","L","XL"]','00b528636c6a2d5930fbd7d82ad6ea49','vastraa39-100','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493658/vastraa39-100.webp',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('00b528636c6a2d5930fbd7d82ad6ea49','vastraa39-100','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493658/vastraa39-100.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('breton','00b528636c6a2d5930fbd7d82ad6ea49',0,1);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('de51ed8c1cead6d2cecd9bf7124c3eee','vastraa39-099','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493657/vastraa39-099.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('breton','de51ed8c1cead6d2cecd9bf7124c3eee',1,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('bc4a8b43f942fac0f66af0eeca006ecb','vastraa39-101','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493658/vastraa39-101.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('breton','bc4a8b43f942fac0f66af0eeca006ecb',2,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_products(id,sku,name,category,price,stock,status,description,sizes_json,image_asset_id,image_public_id,image_url,created_at,updated_at) VALUES('oversized-ochre','VC-oversized-ochre','Oversized tee · Ochre','T-shirts',4299,NULL,'Active','Boxy ochre tee with a small chest mark and a large back print.','["XS","S","M","L","XL"]','ade0c8f317b2eefeb64d02cb035c1ce9','vastraa39-115','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493666/vastraa39-115.webp',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('ade0c8f317b2eefeb64d02cb035c1ce9','vastraa39-115','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493666/vastraa39-115.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('oversized-ochre','ade0c8f317b2eefeb64d02cb035c1ce9',0,1);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('c772a493282ccb37e3ad52fc718a648f','vastraa39-114','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493665/vastraa39-114.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('oversized-ochre','c772a493282ccb37e3ad52fc718a648f',1,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('ed10d6ffdb45b74a4a77d50db60b3ded','vastraa39-116','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493667/vastraa39-116.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('oversized-ochre','ed10d6ffdb45b74a4a77d50db60b3ded',2,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_products(id,sku,name,category,price,stock,status,description,sizes_json,image_asset_id,image_public_id,image_url,created_at,updated_at) VALUES('roadster-teal-shirt','VC-roadster-teal-shirt','Slim-fit casual shirt','Shirts',644,NULL,'Active','98% cotton, 2% elastane · Slim fit · Teal','["38","40","42","44"]','6993f88b7332d2ac715e00fbaa8c7bce','vastraa39-224','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493744/vastraa39-224.webp',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('6993f88b7332d2ac715e00fbaa8c7bce','vastraa39-224','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493744/vastraa39-224.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('roadster-teal-shirt','6993f88b7332d2ac715e00fbaa8c7bce',0,1);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_products(id,sku,name,category,price,stock,status,description,sizes_json,image_asset_id,image_public_id,image_url,created_at,updated_at) VALUES('rare-rabbit-solid-casual-shirt-dey5b7','VC-rare-rabbit-solid-casual-shirt-dey5b7','Solid casual shirt','Shirts',999,NULL,'Active','Cotton Blend · Regular fit · Grey','["XS","S","M","L","XL","XXL","3XL","4XL"]','9d5a0005e2cbe8fb861c03832a18c89e','vastraa39-214','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493743/vastraa39-214.webp',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('9d5a0005e2cbe8fb861c03832a18c89e','vastraa39-214','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493743/vastraa39-214.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('rare-rabbit-solid-casual-shirt-dey5b7','9d5a0005e2cbe8fb861c03832a18c89e',0,1);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('53c7571cbb655c131bf4471f64dc5d60','vastraa39-215','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493739/vastraa39-215.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('rare-rabbit-solid-casual-shirt-dey5b7','53c7571cbb655c131bf4471f64dc5d60',1,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('dac2a66c3252473683a00219ec63a8a5','vastraa39-216','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493742/vastraa39-216.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('rare-rabbit-solid-casual-shirt-dey5b7','dac2a66c3252473683a00219ec63a8a5',2,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_products(id,sku,name,category,price,stock,status,description,sizes_json,image_asset_id,image_public_id,image_url,created_at,updated_at) VALUES('puma-polo-t-shirt-dznybz','VC-puma-polo-t-shirt-dznybz','Polo T-shirt','T-shirts',765,NULL,'Active','Cotton Blend · Slim fit · Beige','["XS","S","M","L","XL","XXL","3XL"]','7b65767b0c6df1c62957a675faadd29a','vastraa39-211','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493737/vastraa39-211.webp',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('7b65767b0c6df1c62957a675faadd29a','vastraa39-211','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493737/vastraa39-211.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('puma-polo-t-shirt-dznybz','7b65767b0c6df1c62957a675faadd29a',0,1);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('7d9b134d26e3f0e5b024ae6b7296f41e','vastraa39-212','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493738/vastraa39-212.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('puma-polo-t-shirt-dznybz','7d9b134d26e3f0e5b024ae6b7296f41e',1,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('075ab5ffb75acbc9b728760ce9d976be','vastraa39-213','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493743/vastraa39-213.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('puma-polo-t-shirt-dznybz','075ab5ffb75acbc9b728760ce9d976be',2,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_products(id,sku,name,category,price,stock,status,description,sizes_json,image_asset_id,image_public_id,image_url,created_at,updated_at) VALUES('levi-s-tapered-jeans-tkzsgy','VC-levi-s-tapered-jeans-tkzsgy','Tapered jeans','Jeans',1078,NULL,'Active','Cotton Lycra Blend · Tapered Fit · Dark Blue','["28","30","32","34","36","38","40","42"]','3f238a719968edc1b7bf869846b2c9a5','vastraa39-191','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493729/vastraa39-191.webp',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('3f238a719968edc1b7bf869846b2c9a5','vastraa39-191','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493729/vastraa39-191.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('levi-s-tapered-jeans-tkzsgy','3f238a719968edc1b7bf869846b2c9a5',0,1);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('99395733df4a39bbe833492477f6feda','vastraa39-192','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493732/vastraa39-192.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('levi-s-tapered-jeans-tkzsgy','99395733df4a39bbe833492477f6feda',1,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('b4d188d612d2fb298498252c96200231','vastraa39-193','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493727/vastraa39-193.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('levi-s-tapered-jeans-tkzsgy','b4d188d612d2fb298498252c96200231',2,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_products(id,sku,name,category,price,stock,status,description,sizes_json,image_asset_id,image_public_id,image_url,created_at,updated_at) VALUES('kotty-relaxed-trousers-y4ywzx','VC-kotty-relaxed-trousers-y4ywzx','Relaxed trousers','Trousers',435,NULL,'Active','Cotton Blend · Relaxed fit · Beige','["28","30","32","34"]','5bb6debb860077fac4eca5cb4d7246ce','vastraa39-188','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493726/vastraa39-188.webp',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('5bb6debb860077fac4eca5cb4d7246ce','vastraa39-188','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493726/vastraa39-188.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('kotty-relaxed-trousers-y4ywzx','5bb6debb860077fac4eca5cb4d7246ce',0,1);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('c7730da76a9a532fd2a5bb22de6dd07f','vastraa39-189','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493725/vastraa39-189.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('kotty-relaxed-trousers-y4ywzx','c7730da76a9a532fd2a5bb22de6dd07f',1,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('5aac301be64ed2499944fdfdea489c1b','vastraa39-190','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493726/vastraa39-190.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('kotty-relaxed-trousers-y4ywzx','5aac301be64ed2499944fdfdea489c1b',2,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_products(id,sku,name,category,price,stock,status,description,sizes_json,image_asset_id,image_public_id,image_url,created_at,updated_at) VALUES('cantabil-quilted-jacket-zg2qyy','VC-cantabil-quilted-jacket-zg2qyy','Quilted jacket','Jackets',1629,NULL,'Active','Nylon · Regular fit · Blue','["M","L","XL","XXL"]','3bfb3c40362b8f2ce076de562b6ca705','vastraa39-162','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493694/vastraa39-162.webp',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('3bfb3c40362b8f2ce076de562b6ca705','vastraa39-162','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493694/vastraa39-162.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('cantabil-quilted-jacket-zg2qyy','3bfb3c40362b8f2ce076de562b6ca705',0,1);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('27c67ec8a689d60b17cb00c4b281b2b4','vastraa39-163','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493716/vastraa39-163.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('cantabil-quilted-jacket-zg2qyy','27c67ec8a689d60b17cb00c4b281b2b4',1,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('47d5eb2e0f6b4210aa6bbf41c8346037','vastraa39-164','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493716/vastraa39-164.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('cantabil-quilted-jacket-zg2qyy','47d5eb2e0f6b4210aa6bbf41c8346037',2,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_products(id,sku,name,category,price,stock,status,description,sizes_json,image_asset_id,image_public_id,image_url,created_at,updated_at) VALUES('loomzy-solid-hoodie-u4tygj','VC-loomzy-solid-hoodie-u4tygj','Solid hoodie','Hoodies',448,NULL,'Active','Fleece · Black','["S","M","L","XL","XXL"]','c6fe6d35bf01780ac15f45e50bb8322b','vastraa39-194','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493728/vastraa39-194.webp',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('c6fe6d35bf01780ac15f45e50bb8322b','vastraa39-194','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493728/vastraa39-194.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('loomzy-solid-hoodie-u4tygj','c6fe6d35bf01780ac15f45e50bb8322b',0,1);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('937425c53fc33f6b4c5d95d6e7bd1b97','vastraa39-195','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493736/vastraa39-195.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('loomzy-solid-hoodie-u4tygj','937425c53fc33f6b4c5d95d6e7bd1b97',1,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('8d3b1f44660a9ffae79f02e2903a0a05','vastraa39-196','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493729/vastraa39-196.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('loomzy-solid-hoodie-u4tygj','8d3b1f44660a9ffae79f02e2903a0a05',2,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_products(id,sku,name,category,price,stock,status,description,sizes_json,image_asset_id,image_public_id,image_url,created_at,updated_at) VALUES('reebok-track-pants-dm5s9s','VC-reebok-track-pants-dm5s9s','Track pants','Track pants',1199,NULL,'Active','Cotton Blend · Green','["XS","S","M","L","XL","XXL"]','4ce57d9d429b65d21536778b0d253047','vastraa39-217','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493741/vastraa39-217.webp',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('4ce57d9d429b65d21536778b0d253047','vastraa39-217','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493741/vastraa39-217.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('reebok-track-pants-dm5s9s','4ce57d9d429b65d21536778b0d253047',0,1);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('77399126fc55d9f49634137878794b3d','vastraa39-218','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493742/vastraa39-218.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('reebok-track-pants-dm5s9s','77399126fc55d9f49634137878794b3d',1,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('997cf8c6a961d5ab3485ae8649e42ca4','vastraa39-219','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493742/vastraa39-219.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('reebok-track-pants-dm5s9s','997cf8c6a961d5ab3485ae8649e42ca4',2,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_products(id,sku,name,category,price,stock,status,description,sizes_json,image_asset_id,image_public_id,image_url,created_at,updated_at) VALUES('bellstone-cargo-shorts-myy4us','VC-bellstone-cargo-shorts-myy4us','Cargo shorts','Shorts',403,NULL,'Active','Pure Cotton · Loose fit · Grey','["S","M","L","XL","XXL","3XL","4XL"]','5c61fa9431a2dd02a3dc83eb0f0b78d4','vastraa39-159','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493695/vastraa39-159.webp',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('5c61fa9431a2dd02a3dc83eb0f0b78d4','vastraa39-159','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493695/vastraa39-159.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('bellstone-cargo-shorts-myy4us','5c61fa9431a2dd02a3dc83eb0f0b78d4',0,1);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('4e3b905300e0c60a16711bdcd112755b','vastraa39-160','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493695/vastraa39-160.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('bellstone-cargo-shorts-myy4us','4e3b905300e0c60a16711bdcd112755b',1,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('65ce2d8d30a29e54e1f7d4c1ca9d718c','vastraa39-161','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493695/vastraa39-161.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('bellstone-cargo-shorts-myy4us','65ce2d8d30a29e54e1f7d4c1ca9d718c',2,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_products(id,sku,name,category,price,stock,status,description,sizes_json,image_asset_id,image_public_id,image_url,created_at,updated_at) VALUES('vdlooks-striped-casual-shirt-6drmwz','VC-vdlooks-striped-casual-shirt-6drmwz','Striped casual shirt','Shirts',298,NULL,'Active','Cotton Blend · Regular fit · Multicolor','["S","M","L","XL","XXL"]','79a454e9460355c4aa7d9d449facb6cc','vastraa39-237','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493767/vastraa39-237.webp',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('79a454e9460355c4aa7d9d449facb6cc','vastraa39-237','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493767/vastraa39-237.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('vdlooks-striped-casual-shirt-6drmwz','79a454e9460355c4aa7d9d449facb6cc',0,1);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('f2dbcacc74434837a57188d12c18f082','vastraa39-238','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493767/vastraa39-238.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('vdlooks-striped-casual-shirt-6drmwz','f2dbcacc74434837a57188d12c18f082',1,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('3f36e7059a9650546c8fa34d8aff577a','vastraa39-239','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493769/vastraa39-239.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('vdlooks-striped-casual-shirt-6drmwz','3f36e7059a9650546c8fa34d8aff577a',2,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_products(id,sku,name,category,price,stock,status,description,sizes_json,image_asset_id,image_public_id,image_url,created_at,updated_at) VALUES('arete-fashions-graphic-crew-neck-t-shirt-t8mwz3','VC-arete-fashions-graphic-crew-neck-t-shirt-t8mwz3','Graphic crew-neck T-shirt','T-shirts',603,NULL,'Active','Pure Cotton · Oversized fit · White','["S","M","L","XL","XXL"]','8e4856ee24729e44332a4b8efc620278','vastraa39-156','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493692/vastraa39-156.webp',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('8e4856ee24729e44332a4b8efc620278','vastraa39-156','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493692/vastraa39-156.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('arete-fashions-graphic-crew-neck-t-shirt-t8mwz3','8e4856ee24729e44332a4b8efc620278',0,1);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('9d6e55d18107a7886721e77c41fb7e9e','vastraa39-157','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493694/vastraa39-157.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('arete-fashions-graphic-crew-neck-t-shirt-t8mwz3','9d6e55d18107a7886721e77c41fb7e9e',1,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('8c8165daa09831fdb216eeb111f8b98a','vastraa39-158','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493693/vastraa39-158.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('arete-fashions-graphic-crew-neck-t-shirt-t8mwz3','8c8165daa09831fdb216eeb111f8b98a',2,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_products(id,sku,name,category,price,stock,status,description,sizes_json,image_asset_id,image_public_id,image_url,created_at,updated_at) VALUES('the-indian-garage-co-straight-jeans-pgtdxh','VC-the-indian-garage-co-straight-jeans-pgtdxh','Straight jeans','Jeans',623,NULL,'Active','Cotton Lycra Blend · Straight Fit · Blue','["28","30","32","34","36","38"]','7b5d489d6ba30ae730ef0a45df644eb0','vastraa39-228','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493756/vastraa39-228.webp',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('7b5d489d6ba30ae730ef0a45df644eb0','vastraa39-228','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493756/vastraa39-228.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('the-indian-garage-co-straight-jeans-pgtdxh','7b5d489d6ba30ae730ef0a45df644eb0',0,1);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('c9217deb5d268b647c5a294079eaae7b','vastraa39-229','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493746/vastraa39-229.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('the-indian-garage-co-straight-jeans-pgtdxh','c9217deb5d268b647c5a294079eaae7b',1,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('f65d59709dd8f13af57e00069a365dc1','vastraa39-230','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493758/vastraa39-230.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('the-indian-garage-co-straight-jeans-pgtdxh','f65d59709dd8f13af57e00069a365dc1',2,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_products(id,sku,name,category,price,stock,status,description,sizes_json,image_asset_id,image_public_id,image_url,created_at,updated_at) VALUES('el-cielo-regular-trousers-ehudhx','VC-el-cielo-regular-trousers-ehudhx','Regular trousers','Trousers',497,NULL,'Active','Cotton Blend · Regular Fit · Beige','["28","30","32","34","36","38"]','3b728612d208fe2b9645c84745df3d09','vastraa39-170','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493718/vastraa39-170.webp',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('3b728612d208fe2b9645c84745df3d09','vastraa39-170','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493718/vastraa39-170.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('el-cielo-regular-trousers-ehudhx','3b728612d208fe2b9645c84745df3d09',0,1);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('e6a3069dc34a5948d1007e0add762b54','vastraa39-171','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493718/vastraa39-171.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('el-cielo-regular-trousers-ehudhx','e6a3069dc34a5948d1007e0add762b54',1,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('8d85c2162340be5b040d54628aa6fc13','vastraa39-172','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493720/vastraa39-172.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('el-cielo-regular-trousers-ehudhx','8d85c2162340be5b040d54628aa6fc13',2,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_products(id,sku,name,category,price,stock,status,description,sizes_json,image_asset_id,image_public_id,image_url,created_at,updated_at) VALUES('plus91-colour-block-jacket-jkfktq','VC-plus91-colour-block-jacket-jkfktq','Colour-block jacket','Jackets',483,NULL,'Active','Nylon · Multicolor','["S","M","L","XL","XXL"]','8c153f15572df8753f1fce0cb542fe0c','vastraa39-208','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493736/vastraa39-208.webp',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('8c153f15572df8753f1fce0cb542fe0c','vastraa39-208','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493736/vastraa39-208.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('plus91-colour-block-jacket-jkfktq','8c153f15572df8753f1fce0cb542fe0c',0,1);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('530636fe14d333148f4510660a50e28a','vastraa39-209','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493737/vastraa39-209.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('plus91-colour-block-jacket-jkfktq','530636fe14d333148f4510660a50e28a',1,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('51fe38d5921e4bf1c134183a4bbb747e','vastraa39-210','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493740/vastraa39-210.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('plus91-colour-block-jacket-jkfktq','51fe38d5921e4bf1c134183a4bbb747e',2,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_products(id,sku,name,category,price,stock,status,description,sizes_json,image_asset_id,image_public_id,image_url,created_at,updated_at) VALUES('tripr-graphic-hoodie-kegpnq','VC-tripr-graphic-hoodie-kegpnq','Graphic hoodie','Hoodies',828,NULL,'Active','Cotton Blend · Dark Green','["S","M","L","XL","XXL"]','302699ecf27ef303c80ceb857e66a412','vastraa39-234','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493768/vastraa39-234.webp',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('302699ecf27ef303c80ceb857e66a412','vastraa39-234','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493768/vastraa39-234.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('tripr-graphic-hoodie-kegpnq','302699ecf27ef303c80ceb857e66a412',0,1);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('4cde3708ea9f8a10ccec3c5b6055e307','vastraa39-235','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493765/vastraa39-235.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('tripr-graphic-hoodie-kegpnq','4cde3708ea9f8a10ccec3c5b6055e307',1,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('2e655e7a26393019054b2a6b01436695','vastraa39-236','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493769/vastraa39-236.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('tripr-graphic-hoodie-kegpnq','2e655e7a26393019054b2a6b01436695',2,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_products(id,sku,name,category,price,stock,status,description,sizes_json,image_asset_id,image_public_id,image_url,created_at,updated_at) VALUES('keesun-striped-track-pants-n5uvnj','VC-keesun-striped-track-pants-n5uvnj','Striped track pants','Track pants',326,NULL,'Active','Acrylic Blend · Beige','["S","M","L","XL","XXL"]','19510ad1802013b672c661097e3f8f37','vastraa39-185','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493724/vastraa39-185.webp',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('19510ad1802013b672c661097e3f8f37','vastraa39-185','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493724/vastraa39-185.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('keesun-striped-track-pants-n5uvnj','19510ad1802013b672c661097e3f8f37',0,1);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('ded36082ccc5182a5baaf7feaa2bebfd','vastraa39-186','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493724/vastraa39-186.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('keesun-striped-track-pants-n5uvnj','ded36082ccc5182a5baaf7feaa2bebfd',1,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('471681a93510891cf00a8d963b811bdf','vastraa39-187','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493725/vastraa39-187.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('keesun-striped-track-pants-n5uvnj','471681a93510891cf00a8d963b811bdf',2,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_products(id,sku,name,category,price,stock,status,description,sizes_json,image_asset_id,image_public_id,image_url,created_at,updated_at) VALUES('coastal-clothier-cargo-shorts-pack-of-2-phgpju','VC-coastal-clothier-cargo-shorts-pack-of-2-phgpju','Cargo shorts – Pack of 2','Shorts',489,NULL,'Active','Polyester · Regular fit · Black, Grey','["S","M","L","XXL"]','d02a6e59191f61b794738a811851df4a','vastraa39-167','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493719/vastraa39-167.webp',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('d02a6e59191f61b794738a811851df4a','vastraa39-167','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493719/vastraa39-167.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('coastal-clothier-cargo-shorts-pack-of-2-phgpju','d02a6e59191f61b794738a811851df4a',0,1);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('2721884fe36f63a2c715778d946b2638','vastraa39-168','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493717/vastraa39-168.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('coastal-clothier-cargo-shorts-pack-of-2-phgpju','2721884fe36f63a2c715778d946b2638',1,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('1180c7df464c0b3b9cab2eb7995ffbf8','vastraa39-169','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493718/vastraa39-169.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('coastal-clothier-cargo-shorts-pack-of-2-phgpju','1180c7df464c0b3b9cab2eb7995ffbf8',2,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_products(id,sku,name,category,price,stock,status,description,sizes_json,image_asset_id,image_public_id,image_url,created_at,updated_at) VALUES('spoque-textured-casual-shirt-ymzztn','VC-spoque-textured-casual-shirt-ymzztn','Textured casual shirt','Shirts',328,NULL,'Active','Polycotton · Regular fit · Grey','["S","M","L","XL","XXL","3XL","4XL"]','ec4187a759aeb38ab663dd0953c2f899','vastraa39-225','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493763/vastraa39-225.webp',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('ec4187a759aeb38ab663dd0953c2f899','vastraa39-225','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493763/vastraa39-225.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('spoque-textured-casual-shirt-ymzztn','ec4187a759aeb38ab663dd0953c2f899',0,1);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('67ddb70b1f86d212f39d2e359875653b','vastraa39-226','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493764/vastraa39-226.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('spoque-textured-casual-shirt-ymzztn','67ddb70b1f86d212f39d2e359875653b',1,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('702e06663357507edcccb107601df942','vastraa39-227','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493745/vastraa39-227.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('spoque-textured-casual-shirt-ymzztn','702e06663357507edcccb107601df942',2,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_products(id,sku,name,category,price,stock,status,description,sizes_json,image_asset_id,image_public_id,image_url,created_at,updated_at) VALUES('aachipan-colour-block-polo-jm6frx','VC-aachipan-colour-block-polo-jm6frx','Colour-block polo','T-shirts',310,NULL,'Active','Pure Cotton · Regular fit · Dark Blue','["S","M","L","XL","XXL"]','8acfafe8f5fd4c43ae3227b53fe2e645','vastraa39-150','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493688/vastraa39-150.webp',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('8acfafe8f5fd4c43ae3227b53fe2e645','vastraa39-150','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493688/vastraa39-150.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('aachipan-colour-block-polo-jm6frx','8acfafe8f5fd4c43ae3227b53fe2e645',0,1);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('7df1653ef116b84768118b8e22405b23','vastraa39-151','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493691/vastraa39-151.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('aachipan-colour-block-polo-jm6frx','7df1653ef116b84768118b8e22405b23',1,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('31b059b084116b33d0ed9ae378596ac2','vastraa39-152','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493691/vastraa39-152.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('aachipan-colour-block-polo-jm6frx','31b059b084116b33d0ed9ae378596ac2',2,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_products(id,sku,name,category,price,stock,status,description,sizes_json,image_asset_id,image_public_id,image_url,created_at,updated_at) VALUES('high-denim-straight-jeans-kr2sxh','VC-high-denim-straight-jeans-kr2sxh','Straight jeans','Jeans',469,NULL,'Active','Denim · Straight Fit · Grey','["26","28","30","32","34","36"]','be58bfe3862f84e5d21e7b2790112e6b','vastraa39-176','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493721/vastraa39-176.webp',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('be58bfe3862f84e5d21e7b2790112e6b','vastraa39-176','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493721/vastraa39-176.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('high-denim-straight-jeans-kr2sxh','be58bfe3862f84e5d21e7b2790112e6b',0,1);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('69ddec1cc7b006d7e75598b00e14f9bf','vastraa39-177','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493722/vastraa39-177.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('high-denim-straight-jeans-kr2sxh','69ddec1cc7b006d7e75598b00e14f9bf',1,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('3111e7e118678ee967652792fa69c0b4','vastraa39-178','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493722/vastraa39-178.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('high-denim-straight-jeans-kr2sxh','3111e7e118678ee967652792fa69c0b4',2,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_products(id,sku,name,category,price,stock,status,description,sizes_json,image_asset_id,image_public_id,image_url,created_at,updated_at) VALUES('hustlewell-loose-trousers-ddznuq','VC-hustlewell-loose-trousers-ddznuq','Loose trousers','Trousers',286,NULL,'Active','Cotton Blend · Loose Fit · Grey','["28","30","32","34"]','ad51f8be24a2c6664a7e41e21aba764e','vastraa39-179','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493722/vastraa39-179.webp',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('ad51f8be24a2c6664a7e41e21aba764e','vastraa39-179','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493722/vastraa39-179.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('hustlewell-loose-trousers-ddznuq','ad51f8be24a2c6664a7e41e21aba764e',0,1);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('84860b97da2cc574a8781904823fa072','vastraa39-180','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493722/vastraa39-180.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('hustlewell-loose-trousers-ddznuq','84860b97da2cc574a8781904823fa072',1,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('36fb297a31addbe12977dc608bbb0557','vastraa39-181','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493723/vastraa39-181.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('hustlewell-loose-trousers-ddznuq','36fb297a31addbe12977dc608bbb0557',2,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_products(id,sku,name,category,price,stock,status,description,sizes_json,image_asset_id,image_public_id,image_url,created_at,updated_at) VALUES('motrex-appliqu-jacket-zk4wx6','VC-motrex-appliqu-jacket-zk4wx6','Appliqué jacket','Jackets',483,NULL,'Active','Polyester · Regular fit · White, Red','["S","M","L","XL","XXL","3XL","4XL","5XL"]','36b8b2593aca73328a4e23124556cd4b','vastraa39-200','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493736/vastraa39-200.webp',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('36b8b2593aca73328a4e23124556cd4b','vastraa39-200','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493736/vastraa39-200.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('motrex-appliqu-jacket-zk4wx6','36b8b2593aca73328a4e23124556cd4b',0,1);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('a39061e1ea63b18b1c303adecfd746bf','vastraa39-201','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493732/vastraa39-201.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('motrex-appliqu-jacket-zk4wx6','a39061e1ea63b18b1c303adecfd746bf',1,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('cfeba16d2718d846e6d0b59f9f635d76','vastraa39-202','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493733/vastraa39-202.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('motrex-appliqu-jacket-zk4wx6','cfeba16d2718d846e6d0b59f9f635d76',2,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_products(id,sku,name,category,price,stock,status,description,sizes_json,image_asset_id,image_public_id,image_url,created_at,updated_at) VALUES('m2hit-printed-zip-hoodie-xkvayz','VC-m2hit-printed-zip-hoodie-xkvayz','Printed zip hoodie','Hoodies',448,NULL,'Active','Cotton Blend · Grey','["M","L","XL","XXL"]','cbfa40183352a25686e2dec1f235ee3b','vastraa39-197','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493729/vastraa39-197.webp',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('cbfa40183352a25686e2dec1f235ee3b','vastraa39-197','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493729/vastraa39-197.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('m2hit-printed-zip-hoodie-xkvayz','cbfa40183352a25686e2dec1f235ee3b',0,1);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('fc8a43959fbf73904bbb8ae5ef3217ba','vastraa39-198','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493731/vastraa39-198.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('m2hit-printed-zip-hoodie-xkvayz','fc8a43959fbf73904bbb8ae5ef3217ba',1,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('58f5c50bc60a6605699793d02d636e67','vastraa39-199','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493731/vastraa39-199.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('m2hit-printed-zip-hoodie-xkvayz','58f5c50bc60a6605699793d02d636e67',2,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_products(id,sku,name,category,price,stock,status,description,sizes_json,image_asset_id,image_public_id,image_url,created_at,updated_at) VALUES('paralians-striped-track-pants-hhgagx','VC-paralians-striped-track-pants-hhgagx','Striped track pants','Track pants',278,NULL,'Active','Polyester · Black','["S","M","L","XL","XXL"]','43f19ef843fc65cfec2643827d69be1e','vastraa39-205','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493740/vastraa39-205.webp',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('43f19ef843fc65cfec2643827d69be1e','vastraa39-205','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493740/vastraa39-205.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('paralians-striped-track-pants-hhgagx','43f19ef843fc65cfec2643827d69be1e',0,1);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('eac82dbc8cb2e11b1ee9f7f62c45ec04','vastraa39-206','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493735/vastraa39-206.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('paralians-striped-track-pants-hhgagx','eac82dbc8cb2e11b1ee9f7f62c45ec04',1,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('40276bb178f51ec8c01d659b2026a089','vastraa39-207','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493735/vastraa39-207.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('paralians-striped-track-pants-hhgagx','40276bb178f51ec8c01d659b2026a089',2,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_products(id,sku,name,category,price,stock,status,description,sizes_json,image_asset_id,image_public_id,image_url,created_at,updated_at) VALUES('adrenex-training-shorts-pack-of-2-vm79ep','VC-adrenex-training-shorts-pack-of-2-vm79ep','Training shorts – Pack of 2','Shorts',278,NULL,'Active','Lycra Blend · Black, Orange','["M","L","XL","XXL","3XL"]','361c4a7191be8db9f8a70855c4a01438','vastraa39-153','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493690/vastraa39-153.webp',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('361c4a7191be8db9f8a70855c4a01438','vastraa39-153','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493690/vastraa39-153.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('adrenex-training-shorts-pack-of-2-vm79ep','361c4a7191be8db9f8a70855c4a01438',0,1);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('3da0ae4d04a666537f550dd11bcdf055','vastraa39-154','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493690/vastraa39-154.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('adrenex-training-shorts-pack-of-2-vm79ep','3da0ae4d04a666537f550dd11bcdf055',1,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('70aa5740480a42ccae0e4440b91b2621','vastraa39-155','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493690/vastraa39-155.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('adrenex-training-shorts-pack-of-2-vm79ep','70aa5740480a42ccae0e4440b91b2621',2,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_products(id,sku,name,category,price,stock,status,description,sizes_json,image_asset_id,image_public_id,image_url,created_at,updated_at) VALUES('nortex-embroidered-shirt-ctuyby','VC-nortex-embroidered-shirt-ctuyby','Embroidered shirt','Shirts',349,NULL,'Active','Pure Cotton · Regular fit · Cream','["S","M","L","XL","XXL"]','43f136d937549dcc6580570cdc5e57da','vastraa39-203','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493734/vastraa39-203.webp',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('43f136d937549dcc6580570cdc5e57da','vastraa39-203','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493734/vastraa39-203.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('nortex-embroidered-shirt-ctuyby','43f136d937549dcc6580570cdc5e57da',0,1);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('c283f94a0999aabcb1ac17b7cd6f4aaf','vastraa39-204','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493734/vastraa39-204.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('nortex-embroidered-shirt-ctuyby','c283f94a0999aabcb1ac17b7cd6f4aaf',1,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_products(id,sku,name,category,price,stock,status,description,sizes_json,image_asset_id,image_public_id,image_url,created_at,updated_at) VALUES('trillion-henley-t-shirt-wph3fg','VC-trillion-henley-t-shirt-wph3fg','Henley T-shirt','T-shirts',370,NULL,'Active','Polyester · Regular fit · Black','["S","M","L","XL","XXL"]','91fb8917fcd6a5db1acc409c5ed74277','vastraa39-231','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493760/vastraa39-231.webp',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('91fb8917fcd6a5db1acc409c5ed74277','vastraa39-231','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493760/vastraa39-231.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('trillion-henley-t-shirt-wph3fg','91fb8917fcd6a5db1acc409c5ed74277',0,1);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('dd8df635fbaaad4f359bb52445a39e02','vastraa39-232','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493757/vastraa39-232.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('trillion-henley-t-shirt-wph3fg','dd8df635fbaaad4f359bb52445a39e02',1,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('b72b073c3292528b88f63b7f18c26b59','vastraa39-233','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493766/vastraa39-233.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('trillion-henley-t-shirt-wph3fg','b72b073c3292528b88f63b7f18c26b59',2,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_products(id,sku,name,category,price,stock,status,description,sizes_json,image_asset_id,image_public_id,image_url,created_at,updated_at) VALUES('7-cuts-straight-jeans-xpagnk','VC-7-cuts-straight-jeans-xpagnk','Straight jeans','Jeans',445,NULL,'Active','Denim · Straight Fit · Grey','["28","30","32","34","36"]','963727b68686b497c025b4de3c4558a3','vastraa39-147','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493686/vastraa39-147.webp',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('963727b68686b497c025b4de3c4558a3','vastraa39-147','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493686/vastraa39-147.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('7-cuts-straight-jeans-xpagnk','963727b68686b497c025b4de3c4558a3',0,1);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('27f31b6067b823f442da29a76ea164ab','vastraa39-148','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493688/vastraa39-148.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('7-cuts-straight-jeans-xpagnk','27f31b6067b823f442da29a76ea164ab',1,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('f441cf8d96ef054ae3475073ab569a29','vastraa39-149','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493688/vastraa39-149.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('7-cuts-straight-jeans-xpagnk','f441cf8d96ef054ae3475073ab569a29',2,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_products(id,sku,name,category,price,stock,status,description,sizes_json,image_asset_id,image_public_id,image_url,created_at,updated_at) VALUES('roadster-slim-trousers-2aszmh','VC-roadster-slim-trousers-2aszmh','Slim trousers','Trousers',377,NULL,'Active','Pure Cotton · Slim Fit · Blue','["28","30","32","34","36"]','d90fd1e5cc5e21d1a32a11a2d6bb2cb6','vastraa39-221','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493743/vastraa39-221.webp',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('d90fd1e5cc5e21d1a32a11a2d6bb2cb6','vastraa39-221','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493743/vastraa39-221.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('roadster-slim-trousers-2aszmh','d90fd1e5cc5e21d1a32a11a2d6bb2cb6',0,1);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('6ea558e2f23ac138e7812a09167efcd2','vastraa39-222','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493743/vastraa39-222.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('roadster-slim-trousers-2aszmh','6ea558e2f23ac138e7812a09167efcd2',1,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('375b5830aedae9f497eef0b09a4a6b0f','vastraa39-223','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493744/vastraa39-223.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('roadster-slim-trousers-2aszmh','375b5830aedae9f497eef0b09a4a6b0f',2,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_products(id,sku,name,category,price,stock,status,description,sizes_json,image_asset_id,image_public_id,image_url,created_at,updated_at) VALUES('clwn-sleeveless-jacket-3ef9bv','VC-clwn-sleeveless-jacket-3ef9bv','Sleeveless jacket','Jackets',759,NULL,'Active','Faux Leather · Relaxed fit · Black','["S","M","L","XL"]','a30a24d5d62f70a0bd5955484464632a','vastraa39-165','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493716/vastraa39-165.webp',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('a30a24d5d62f70a0bd5955484464632a','vastraa39-165','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493716/vastraa39-165.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('clwn-sleeveless-jacket-3ef9bv','a30a24d5d62f70a0bd5955484464632a',0,1);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('e755394b0c1c7182f9ee302d7c6dd590','vastraa39-166','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493717/vastraa39-166.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('clwn-sleeveless-jacket-3ef9bv','e755394b0c1c7182f9ee302d7c6dd590',1,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_products(id,sku,name,category,price,stock,status,description,sizes_json,image_asset_id,image_public_id,image_url,created_at,updated_at) VALUES('greensixapparel-fleece-hoodie-aptpwm','VC-greensixapparel-fleece-hoodie-aptpwm','Fleece hoodie','Hoodies',369,NULL,'Active','Cotton Fleece Blend · Grey','["S","M","L","XL","XXL"]','9d5451d6048d54b0fb40b44b46839a30','vastraa39-173','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493720/vastraa39-173.webp',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('9d5451d6048d54b0fb40b44b46839a30','vastraa39-173','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493720/vastraa39-173.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('greensixapparel-fleece-hoodie-aptpwm','9d5451d6048d54b0fb40b44b46839a30',0,1);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('c7f91faf20fe8ff2f09759b69c7a4a35','vastraa39-174','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493719/vastraa39-174.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('greensixapparel-fleece-hoodie-aptpwm','c7f91faf20fe8ff2f09759b69c7a4a35',1,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('b60ffece8debbc98e700358de8967ff0','vastraa39-175','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493720/vastraa39-175.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('greensixapparel-fleece-hoodie-aptpwm','b60ffece8debbc98e700358de8967ff0',2,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_products(id,sku,name,category,price,stock,status,description,sizes_json,image_asset_id,image_public_id,image_url,created_at,updated_at) VALUES('joggers-park-colour-block-track-pants-fddgfp','VC-joggers-park-colour-block-track-pants-fddgfp','Colour-block track pants','Track pants',498,NULL,'Active','Polyester · Multicolor','["S","M","L","XL","XXL","3XL","4XL","5XL"]','39951bc124676f10094ae8da4760f084','vastraa39-182','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493724/vastraa39-182.webp',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('39951bc124676f10094ae8da4760f084','vastraa39-182','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493724/vastraa39-182.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('joggers-park-colour-block-track-pants-fddgfp','39951bc124676f10094ae8da4760f084',0,1);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('b8994903fd6daf3a9c7b75c691f492fe','vastraa39-183','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493723/vastraa39-183.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('joggers-park-colour-block-track-pants-fddgfp','b8994903fd6daf3a9c7b75c691f492fe',1,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('166393b0fbc4e5f3c470190ab243da59','vastraa39-184','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493724/vastraa39-184.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('joggers-park-colour-block-track-pants-fddgfp','166393b0fbc4e5f3c470190ab243da59',2,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_products(id,sku,name,category,price,stock,status,description,sizes_json,image_asset_id,image_public_id,image_url,created_at,updated_at) VALUES('wereko-casual-shorts-pack-of-3-gag6ph','VC-wereko-casual-shorts-pack-of-3-gag6ph','Casual shorts – Pack of 3','Shorts',386,NULL,'Active','Lycra Blend · Regular fit · Dark Blue, Silver, Black','["M","L","XL","XXL"]','2d00be14313c59bbf56c67326affd29e','vastraa39-240','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493767/vastraa39-240.webp',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('2d00be14313c59bbf56c67326affd29e','vastraa39-240','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493767/vastraa39-240.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('wereko-casual-shorts-pack-of-3-gag6ph','2d00be14313c59bbf56c67326affd29e',0,1);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('e73a75ef7246ded34844f6808fc861ff','vastraa39-241','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493769/vastraa39-241.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('wereko-casual-shorts-pack-of-3-gag6ph','e73a75ef7246ded34844f6808fc861ff',1,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('03bc9680aaa5690ce3e9bce789c9a1e3','vastraa39-242','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493769/vastraa39-242.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('wereko-casual-shorts-pack-of-3-gag6ph','03bc9680aaa5690ce3e9bce789c9a1e3',2,0);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_products(id,sku,name,category,price,stock,status,description,sizes_json,image_asset_id,image_public_id,image_url,created_at,updated_at) VALUES('roadster-black-polo','VC-roadster-black-polo','Polo T-shirt','T-shirts',1499,NULL,'Active','Polyester and cotton · Regular fit · Black','["XS","S","M","L","XL","XXL","3XL"]','490e7c297ce7e3ff3e30a0cea0b9d8ef','vastraa39-220','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493743/vastraa39-220.webp',CURRENT_TIMESTAMP,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_media(asset_id,public_id,secure_url,cleanup_pending,created_at) VALUES('490e7c297ce7e3ff3e30a0cea0b9d8ef','vastraa39-220','https://res.cloudinary.com/dpndj7zd1/image/upload/v1797493743/vastraa39-220.webp',0,CURRENT_TIMESTAMP);
--> statement-breakpoint
INSERT OR IGNORE INTO managed_product_images(product_id,asset_id,position,is_cover) VALUES('roadster-black-polo','490e7c297ce7e3ff3e30a0cea0b9d8ef',0,1);
