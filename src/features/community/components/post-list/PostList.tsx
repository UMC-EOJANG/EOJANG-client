import PostCard, { type PostCardProps } from "../post-card/PostCard";
import * as styles from "./PostList.css";

interface PostListProps {
  posts: PostCardProps[];
}

const PostList = ({ posts }: PostListProps) => {
  return (
    <div className={styles.container}>
      {posts.map((post) => (
        <PostCard key={post.postId} {...post} />
      ))}
    </div>
  );
};

export default PostList;
