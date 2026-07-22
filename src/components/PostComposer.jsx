import { useState } from "react";

const platformLimits = {
  Twitter: 280,
  Facebook: 63206,
  Instagram: 2200,
  LinkedIn: 3000,
};

function PostComposer() {
  const [platform, setPlatform] = useState("Twitter");
  const [post, setPost] = useState("");

  const limit = platformLimits[platform];
  const remaining = limit - post.length;

  const isValid = post.length <= limit;

  return (
    <div className="container">
      <h2>Post Composer</h2>

      <label>Select Platform</label>

      <select
        value={platform}
        onChange={(e) => setPlatform(e.target.value)}
      >
        <option value="Twitter">Twitter</option>
        <option value="Facebook">Facebook</option>
        <option value="Instagram">Instagram</option>
        <option value="LinkedIn">LinkedIn</option>
      </select>

      <br />
      <br />

      <textarea
        rows="8"
        cols="50"
        placeholder="Write your post here..."
        value={post}
        onChange={(e) => setPost(e.target.value)}
      />

      <p>
        Characters: {post.length} / {limit}
      </p>

      {remaining >= 0 ? (
        <p style={{ color: "green" }}>
          Remaining Characters: {remaining}
        </p>
      ) : (
        <p style={{ color: "red" }}>
          Character limit exceeded by {-remaining} characters
        </p>
      )}

      <button disabled={!isValid}>
        Publish Post
      </button>
    </div>
  );
}

export default PostComposer;