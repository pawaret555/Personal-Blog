
import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
} from "@/components/ui/alert-dialog";

function ViewPostPage() {
  const [post, setPost] = useState(null);
  const [isLoginDialogOpen, setIsLoginDialogOpen] = useState(false);

  const params = useParams();
  const isLoggedIn = false;

  async function fetchPost() {
    const response = await axios.get(
      `https://blog-post-project-api.vercel.app/posts/${params.id}`
    );

    setPost(response.data);
  }

  useEffect(() => {
    fetchPost();
  }, [params.id]);

  function handleLoginRequired() {
    if (!isLoggedIn) {
      setIsLoginDialogOpen(true);
    }
  }

  if (!post) {
    return (
      <div
        className="min-h-screen flex items-center justify-center bg-cover bg-center bg-fixed"
        style={{
          backgroundImage: "url('/images/basckground v.1.png')",
        }}
      >
        <p className="text-white text-lg">Loading article...</p>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-fixed px-4 py-10"
      style={{
        backgroundImage: "url('/images/basckground v.1.png')",
      }}
    >
      <div className="mx-auto max-w-4xl space-y-6">

        {/* Article Section */}
        <article className="overflow-hidden rounded-xl bg-[#58303D] shadow-lg">

          <img
            src={post.image}
            alt={post.title}
            className="h-64 w-full object-cover md:h-96"
          />

          <div className="p-6 md:p-8">

            <span className="rounded-full bg-[#EFA3A3] px-3 py-1 text-sm font-medium text-[#21151B]">
              {post.category}
            </span>

            <h1 className="mt-4 mb-3 text-2xl font-bold text-white md:text-4xl">
              {post.title}
            </h1>

            <div className="mb-6 flex flex-wrap gap-3 text-sm text-white/70">
              <span>By {post.author}</span>
              <span>•</span>
              <span>{post.date}</span>
            </div>

            <div className="prose prose-invert max-w-none">
              <ReactMarkdown>
                {post.content || ""}
              </ReactMarkdown>
            </div>

          </div>
        </article>

        {/* Interaction Section */}
        <section className="rounded-xl bg-[#58303D] p-6 shadow-lg">
          <div className="flex items-center justify-between gap-4">

            <h2 className="text-lg font-semibold text-white">
              Enjoyed this article?
            </h2>

            <button
              onClick={handleLoginRequired}
              className="rounded-lg bg-[#EFA3A3] px-5 py-2 font-medium text-[#21151B] transition hover:opacity-80"
            >
              ❤️ Like
            </button>

          </div>
        </section>

        {/* Comment Section */}
        <section className="rounded-xl bg-[#58303D] p-6 shadow-lg">

          <h2 className="mb-4 text-xl font-bold text-white">
            Comments
          </h2>

          <textarea
            placeholder="Please login to write a comment..."
            readOnly
            onClick={handleLoginRequired}
            className="min-h-28 w-full resize-none rounded-lg border border-white/30 bg-[#21151B] p-3 text-white placeholder:text-white/50 outline-none focus:border-[#EFA3A3]"
          />

          <div className="mt-3 flex justify-end">
            <button
              onClick={handleLoginRequired}
              className="rounded-lg bg-[#EFA3A3] px-5 py-2 font-medium text-[#21151B] transition hover:opacity-80"
            >
              Submit Comment
            </button>
          </div>

        </section>

        {/* Alert Dialog */}
        <AlertDialog
          open={isLoginDialogOpen}
          onOpenChange={setIsLoginDialogOpen}
        >
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>
                Login Required
              </AlertDialogTitle>

              <AlertDialogDescription>
                Please login before liking or commenting on this article.
              </AlertDialogDescription>
            </AlertDialogHeader>

            <AlertDialogFooter>
              <AlertDialogCancel>
                Close
              </AlertDialogCancel>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

      </div>
    </div>
  );
}

export default ViewPostPage;
