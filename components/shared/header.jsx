import { formattedDate } from "@/utils";
import React from "react";

export const Dash_Header = ({ heading, description, hideDate }) => {
  return (
    <header className="flex  justify-between   gap-2">
      <div>
        <h1 className="text-white text-3xl font-bold">{heading}</h1>
        <p className="text-gray-400 mt-2">{description}</p>
      </div>

      {hideDate ? null : (
        <span className="text-lg tracking-wide font-medium">
          {formattedDate}
        </span>
      )}
    </header>
  );
};
