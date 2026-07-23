import sendfile from "../config/imagekit.js";

const postImageController = async (req, res) => {
  try {
    let files = req.files;
    if (!files) {
      return res.status(400).json({
        success: false,
        message: "files were not recieved",
      });
    }

    // let uploadedImg = await sendfile(file.buffer, file.originalname);

const folderpath = "/TestFolder"

    let uploadedImg = await Promise.all(
      files.map(async (elem) => {
        return await sendfile(elem.buffer, elem.originalname , folderpath);
      }),
    );

    console.log(files);

    return res.status(200).json({
      success: true,
      message: "file uploaded successfully",
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: `internal error in controller ${error}`,
    });
  }
};

export default postImageController;
