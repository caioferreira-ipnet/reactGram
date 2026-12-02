const Photo = require("../models/Photo.jsx");
const mongoose = require("mongoose");
const User = require("../models/User.jsx");
//Insert photos, with an user related to it

const insertPhoto = async (req, res) => {
  const { title } = req.body;
  const image = req.file.filename;

  const reqUser = req.user;

  const user = await User.findById(reqUser._id);
  const newPhoto = await Photo.create({
    image,
    title,
    userId: user._id,
    username: user.name,
  });
  if (!newPhoto) {
    res.status(422).json({
      errors: ["Houve um erro ao salvar imagem"],
    });
    return;
  }
  res.status(201).json(newPhoto);
};

//Delete photo
const deletePhoto = async (req, res) => {
  const { id } = req.params;
  const reqUser = req.user;

  try {
    const photo = await Photo.findById(id);

    if (!photo) {
      return res.status(404).json({ errors: ["Foto não encontrada"] });
    }

    if (!photo.userId.equals(reqUser._id)) {
      return res.status(422).json({
        errors: ["Houve um erro interno, tente novamente mais tarde!"],
      });
    }

    await Photo.findByIdAndDelete(photo._id);

    return res.status(200).json({
      id: photo._id,
      message: "Foto excluída com sucesso.",
    });
  } catch {
    return res.status(404).json({ errors: ["Foto não encontrada"] });
  }
};

//Get all photos
const getAllPhotos = async (req, res) => {
  const photo = await Photo.find()
    .sort([["createdAt", -1]])
    .exec();
  res.status(200).json(photo);
};

//Get user photos
const getPhotoByUser = async (req, res) => {
  const { id } = req.params;
  const photos = await Photo.find({ userId: id })
    .sort([["createdAt", -1]])
    .exec();
  return res.status(200).json(photos);
};

//Get photo by id
const getPhotoById = async (req, res) => {
  const { id } = req.params;
  const photo = await Photo.findById(new mongoose.Types.ObjectId(id));
  if (!photo) {
    return res.status(404).json({ errors: ["Foto não encontrada"] });
  }
  res.status(200).json(photo);
};

//Update a photo
const updatePhoto = async (req, res) => {
  const { id } = req.params;
  const { title } = req.body;
  const reqUser = req.user;
  const photo = await Photo.findById(id);
  if (!photo) {
    return res.status(404).json({ errors: ["Foto não encontrada"] });
  }
  if (!photo.userId.equals(reqUser._id)) {
    return res
      .status(422)
      .json({ errors: ["Erro interno, tente novamente mais tarde"] });
  }
  if (title) {
    photo.title = title;
  }
  await photo.save();
  res.status(200).json({ photo, message: "Foto atualizada" });
};

const likePhoto = async (req, res) => {
  const { id } = req.params;
  const reqUser = req.user;
  const photo = await Photo.findById(id);

  if (!photo) {
    return res.status(404).json({ errors: ["A foto não foi encontrada"] });
  }

  if (photo.likes.includes(reqUser._id)) {
    return res.status(422).json({ errors: ["Você já curtiu essa foto"] });
  }

  photo.likes.push(reqUser._id);
  photo.save();
  res.status(200).json({
    photoId: photo.id,
    userId: reqUser._id,
    message: "A foto foi curtida",
  });
};

//Search photos by title
const searchPhotos = async (req, res) => {
  const { q } = req.query;
  const photos = await Photo.find({ title: new RegExp(q, "i") }).exec();
  res.status(200).json(photos);
};

// Comment a photo
const commentPhoto = async (req, res) => {
  const { id } = req.params;
  const { comment } = req.body;

  const reqUser = req.user;

  const user = await User.findById(reqUser._id);
  const photo = await Photo.findById(id);

  if (!photo) {
    return res.status(404).json({ errors: ["Foto não encontrada"] });
  }

  const userComment = {
    comment,
    userName: user.name,
    userImage: user.profileImage,
    userId: user._id,
  };

  photo.comments.push(userComment);
  await photo.save();

  res.status(200).json({
    comment: userComment,
    message: "O comentário foi adicionado com sucesso!",
  });
};

module.exports = {
  insertPhoto,
  deletePhoto,
  getAllPhotos,
  getPhotoByUser,
  getPhotoById,
  updatePhoto,
  likePhoto,
  searchPhotos,
  commentPhoto,
};
