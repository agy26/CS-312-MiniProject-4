import { posts } from "../data/posts.js";

export const getPosts = (req, res) => {
  res.json(posts);
};

export const createPost = (req, res) => {
  const { title, content, authorId, authorName } = req.body;
  const id = posts.length + 1;
  const newPost = { id, title, content, authorId, authorName };
  posts.push(newPost);
  res.json(newPost);
};

export const updatePost = (req, res) => {
  const { id } = req.params;
  const { title, content, userId } = req.body;
  const post = posts.find(p => p.id == id);
  if (!post) return res.status(404).json({ message: "Post not found" });
  if (post.authorId !== userId) return res.status(403).json({ message: "Unauthorized" });
  post.title = title;
  post.content = content;
  res.json(post);
};

export const deletePost = (req, res) => {
  const { id } = req.params;
  const { userId } = req.body;
  const index = posts.findIndex(p => p.id == id);
  if (index === -1) return res.status(404).json({ message: "Post not found" });
  if (posts[index].authorId !== userId) return res.status(403).json({ message: "Unauthorized" });
  posts.splice(index, 1);
  res.json({ message: "Post deleted" });
};
