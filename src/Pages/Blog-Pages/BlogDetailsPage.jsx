import React from "react";
import { useParams } from "react-router-dom";

const BlogDetailsPage = () => {
  const { id } = useParams();
  console.log("this blogs need to be shown", id);
  return (
    <div>
      <h2>
        Blog Details page---{`>`} {id}{" "}
      </h2>
    </div>
  );
};

export default BlogDetailsPage;
