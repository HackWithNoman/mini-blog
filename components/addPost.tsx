"use client";

import React, { useState } from "react";
import { Textarea } from "./ui/textarea";
import { addPost } from "@/actions/postsAction";

type FormInputs = {
  title: string;
  slug: string;
  content: string;
};

function AddPost() {
  const [inputs, setInputs] = useState<FormInputs>({
    title: "",
    slug: "",
    content: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const name = e.target.name;
    const value = e.target.value;
    setInputs((values) => ({ ...values, [name]: value }));
  };

  const handleSubmit = (e: React.ChangeEvent<HTMLFormElement>) => {
    e.preventDefault();

    const { title, slug, content } = inputs;

    const res = addPost("1", title, slug, content);

    console.log(res);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-xs">
      <label>
        Title:
        <input
          className="border-2 rounded-sm"
          type="text"
          name="title"
          value={inputs.title}
          onChange={handleChange}
        />
      </label>
      <label>
        Slug:
        <input
          className="border-2 rounded-sm"
          type="text"
          name="slug"
          value={inputs.slug}
          onChange={handleChange}
        />
      </label>
      <label>
        Slug:
        <Textarea
          className="border-2 rounded-sm"
          name="content"
          value={inputs.content}
          onChange={handleChange}
        />
      </label>
      <div>
        <button type="submit" className="border p-2 rounded-sm cursor-pointer">
          Submit
        </button>
      </div>
    </form>
  );
}

export default AddPost;
