import { keepPreviousData, useQuery } from "@tanstack/react-query";
import PostList from "../PostList/PostList";
import SearchBox from "../SearchBox/SearchBox";
import { fetchPosts } from "../../services/postService";
import Modal from "../Modal/Modal";
import Pagination from "../Pagination/Pagination";

import css from "./App.module.css";
import { useState } from "react";
import { useDebounce } from "use-debounce";
import PostForm from "../CreatePostForm/CreatePostForm";
import type { Post } from "../../types/post";
import EditPostForm from "../EditPostForm/EditPostForm";

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCreatePost, setIsCreatePost] = useState(false);
  const [isEditPost, setIsEditPost] = useState(false);
  const [editedPost, setEditedPost] = useState<Post | null>(null);

  const [debouncedSearchQuery] = useDebounce(searchQuery, 300);

  const { data } = useQuery({
    queryKey: ["posts", debouncedSearchQuery, currentPage],
    queryFn: () => fetchPosts(debouncedSearchQuery, currentPage),
    placeholderData: keepPreviousData,
  });

  const posts = data?.data || [];
  const totalPages = data?.totalPosts ? Math.ceil(data?.totalPosts / 8) : 0;

  const onSearch = (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };
  return (
    <div className={css.app}>
      <header className={css.toolbar}>
        <SearchBox value={searchQuery} onSearch={onSearch} />
        {totalPages > 1 && (
          <Pagination
            totalPages={totalPages}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
          />
        )}
        <button
          className={css.button}
          onClick={() => {
            setIsModalOpen(true);
            setIsCreatePost(true);
          }}
        >
          Create post
        </button>
      </header>
      {isModalOpen && (
        <Modal onClose={() => setIsModalOpen(false)}>
          {isCreatePost && <PostForm onClose={() => setIsModalOpen(false)} />}
          {isEditPost && editedPost && (
            <EditPostForm editedPost={editedPost} onClose={() => setIsModalOpen(false)} />
          )}
        </Modal>
      )}
      {posts.length > 0 && (
        <PostList
          posts={posts}
          toggleModal={() => setIsEditPost(true)}
          toggleEditPost={(post) => setEditedPost(post)}
        />
      )}
    </div>
  );
}
