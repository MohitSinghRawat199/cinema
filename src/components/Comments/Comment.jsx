import React from "react";

const Comment = ({ comments }) => {
  return (
    <div>
      {comments.map((item) => (
        <div
          key={item.id}
          className="border-l-2 p-2 m-2 rounded-lg bg-gray-100"
        >
          <div className="flex items-start">
            <img
              className="w-8 h-8 rounded-full"
              src="https://img.freepik.com/free-photo/young-bearded-man-with-striped-shirt_273609-5677.jpg"
              alt={item.user.fullName}
            />
            <div className="ml-2 my-1">
              <h1 className="font-bold">{item.user.fullName}</h1>
              <p>{item.body}</p>
              <p className="text-sm text-gray-500">Likes: {item.likes}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Comment;
