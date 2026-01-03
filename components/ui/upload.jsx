import { CloudUpload } from "lucide-react";
import React from "react";

const Upload = () => {
  return (
    <div className="flex items-center justify-center w-full">
      {" "}
      <label
        for="dropzone-file"
        className="flex flex-col items-center justify-center w-full h-32 bg-neutral-secondary-medium border border-gray-500 border-dashed border-default-strong rounded-base cursor-pointer hover:bg-neutral-tertiary-medium bg-gray-500/5"
      >
        {" "}
        <div className="flex flex-col items-center justify-center text-body pt-5 pb-3">
          {" "}
          <CloudUpload className="text-gray-400" />
          <p className="mb-2 text-sm text-gray-300">
            <span className="font-semibold text-green-300">
              Click to upload
            </span>{" "}
            or drag and drop
          </p>{" "}
          <p className="text-xs text-gray-400">
            SVG, PNG, JPG or GIF (MAX. 800x400px)
          </p>{" "}
        </div>{" "}
        <input id="dropzone-file" type="file" className="hidden" />{" "}
      </label>{" "}
    </div>
  );
};

export default Upload;
