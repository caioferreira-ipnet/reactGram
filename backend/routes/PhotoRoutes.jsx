const express = require("express");
const router = express.Router();

// Controllers
const {
  insertPhoto,
  deletePhoto,
  getAllPhotos,
  getPhotoByUser,
  getPhotoById,
  updatePhoto,
  likePhoto,
  searchPhotos,
  commentPhoto,
} = require("../controllers/PhotoController.jsx");

// Middlewares
const {
  photoValidations,
  photoUpdateValidation,
  commentValidation,
} = require("../middlewares/photoValidations.jsx");
const authGuard = require("../middlewares/AuthGuard.jsx");
const validate = require("../middlewares/handleValidations.jsx");
const { imageUpload } = require("../middlewares/ImageUploads.jsx");

// Routes
//Insert photo
router.post(
  "/",
  authGuard,
  imageUpload.single("image"),
  photoValidations(),
  validate,
  insertPhoto,
);
//Delete photo
router.delete("/:id", authGuard, deletePhoto);
//Get all Photos
router.get("/", authGuard, getAllPhotos);
//get user photos
router.get("/users/:id", authGuard, getPhotoByUser);
//get image
router.get("/search", authGuard, searchPhotos);
//get photo by id
router.get("/:id", authGuard, getPhotoById);
//update photo
router.put("/:id", authGuard, updatePhoto);
//like a photo
router.put("/like/:id", authGuard, likePhoto);
// Comment a photo
router.put(
  "/comment/:id",
  authGuard,
  commentValidation(),
  validate,
  commentPhoto,
);
module.exports = router;
