import axios from "axios";
import type { Post } from "../types/post";

axios.defaults.baseURL = "https://jsonplaceholder.typicode.com";

interface FetchPostsProps {
  data: Post[];
  totalPosts: number;
}

interface NewPostProps {
  title: string;
  body: string;
}

export const fetchPosts = async (searchText: string, page: number): Promise<FetchPostsProps> => {
  const res = await axios.get<Post[]>("/posts", {
    params: { ...(searchText && { q: searchText }), _page: page, _limit: 8 },
  });
  const totalPosts = Number(res.headers["x-total-count"]);
  return { data: res.data, totalPosts };
};

export const createPost = async (newPost: NewPostProps): Promise<Post> => {
  const res = await axios.post<Post>("/posts", newPost);
  return res.data;
};

export const editPost = async (newDataPost) => {};

export const deletePost = async (postId: number): Promise<Post> => {
  const res = await axios.delete<Post>(`/posts/${postId}`);
  return res.data;
};
