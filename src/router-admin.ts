import express from "express";
// express → Express framework

const routerAdmin = express.Router();
// admin uchun alohida Router yaratdik

import storeController from "./controllers/store.controller";
import productController from "./controllers/product.controller";
import partnerController from "./controllers/partner.controller";
import makeUploader from "./libs/utils/uploader";
// storeController'ni controller faylidan olib keldik

routerAdmin.get("/", storeController.goHome);

routerAdmin
    .get("/login", storeController.getLogin)
    .post("/login", storeController.processLogin);

// ENG MUHIM:
// GET /login → login sahifasini ko‘rsatadi
// POST /loginProcess → login ma'lumotlarini QABUL QILIB, qayta ishlaydi

routerAdmin
    .get("/signup", storeController.getSignup)
    .post(
        "/signup",
        makeUploader("members").single("memberImage"),
        storeController.processSignup,
    );

routerAdmin.get("/logout", storeController.logout);
routerAdmin.get("/check-me", storeController.checkAuthSession);

/**Product */
routerAdmin.get(
    "/product/all",
    storeController.verifyStore,
    productController.getAllProducts,
);
routerAdmin.post(
    "/product/create",
    storeController.verifyStore,
    makeUploader("products").array("productImages", 5),
    productController.createNewProduct,
);
routerAdmin.post(
    "/product/:id",
    storeController.verifyStore,
    productController.updateChosenProduct,
);

/**User */
routerAdmin.get(
    "/user/all",
    storeController.verifyStore,
    storeController.getUsers,
);
routerAdmin.post(
    "/user/edit",
    storeController.verifyStore,
    storeController.updateChosenUser,
);

/**Partner */
routerAdmin.get(
    "/partner/all",
    storeController.verifyStore,
    partnerController.getRequests,
);
routerAdmin.post(
    "/partner/edit",
    storeController.verifyStore,
    partnerController.updateRequest,
);
export default routerAdmin;
