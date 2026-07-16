import mongoose from "mongoose";
import bcrypt from "bcrypt";

const PostSchema = new mongoose.Schema(
  {
    media_urls: [
      {
        required: true,
        type: String,
      },
    ],
    captions: {
      type: String,
    },
    likes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
      },
    ],
    comments: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "comments",
      },
    ],
    location: {
      type: String,
    },
  },
  {
    timestamps: true,
  },
);

const Postmodel = mongoose.model("users", PostSchema);
export default Postmodel;
