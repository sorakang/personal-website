const Post = ({ posts }) => {
  return (
    <div className="posts">
      {posts.map((post) => (
        <div className="post" key={post.id ?? `${post.name}-${post.company}`}>
          <h4>{post.name}</h4>
          <p>{post.company}</p>
        </div>
      ))}
    </div>
  );
};

export default Post;
