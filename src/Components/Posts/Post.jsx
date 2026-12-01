import { NewsCard } from "../site/News";

/** Kept for older imports; renders the shared news card. */
const Post = ({ postData }) => (postData?._id ? <NewsCard post={postData} /> : null);

export default Post;
