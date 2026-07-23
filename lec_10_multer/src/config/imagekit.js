import Imagekit from "imagekit";
import dotenv from "dotenv";
dotenv.config();

const storageInstance = new Imagekit({
  publicKey: process.env.PUB_KEY,
  privateKey: process.env.PRI_KEY,
  urlEndpoint: process.env.URL,
});

const sendfile = async (file, fileName, folderpath = "/") => {
  return await storageInstance.upload({
    file,
    fileName,
    folder: folderpath,
  });
};

export default sendfile;
