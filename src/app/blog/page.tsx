import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, User } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog | Ontario Bulk",
  description:
    "Industry insights, company news, and expert perspectives on bulk transportation, logistics, and supply chain management.",
};

const posts = [
  {
    slug: "future-of-bulk-transport-2024",
    title: "The Future of Bulk Transport: Trends to Watch in 2024",
    excerpt:
      "Explore the emerging trends shaping the bulk transportation industry, from sustainability initiatives to technological innovations.",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800",
    category: "Industry Insights",
    author: "Michael Chen",
    date: "January 15, 2024",
    readTime: "5 min read",
    featured: true,
  },
  {
    slug: "food-grade-transport-safety",
    title: "Ensuring Food Safety in Bulk Liquid Transport",
    excerpt:
      "Learn about the rigorous protocols and certifications required for safe food-grade liquid transportation.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800",
    category: "Safety",
    author: "Jennifer Lee",
    date: "January 8, 2024",
    readTime: "4 min read",
    featured: false,
  },
  {
    slug: "winter-fleet-preparation",
    title: "Preparing Your Fleet for Winter Operations",
    excerpt:
      "Essential maintenance tips and safety protocols for bulk transport operations during harsh Canadian winters.",
    image: "https://images.unsplash.com/photo-1516912481808-3406841bd33c?q=80&w=800",
    category: "Operations",
    author: "David Thompson",
    date: "December 20, 2023",
    readTime: "6 min read",
    featured: false,
  },
  {
    slug: "sustainable-logistics-practices",
    title: "Sustainable Practices in Modern Logistics",
    excerpt:
      "How Ontario Bulk is reducing its environmental footprint through fuel-efficient vehicles and eco-friendly operations.",
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=800",
    category: "Sustainability",
    author: "Sarah Mitchell",
    date: "December 12, 2023",
    readTime: "4 min read",
    featured: false,
  },
  {
    slug: "chemical-transport-regulations",
    title: "Understanding Chemical Transport Regulations in Ontario",
    excerpt:
      "A comprehensive guide to TDG regulations and compliance requirements for chemical bulk transport.",
    image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?q=80&w=800",
    category: "Compliance",
    author: "Jennifer Lee",
    date: "November 28, 2023",
    readTime: "7 min read",
    featured: false,
  },
  {
    slug: "driver-safety-culture",
    title: "Building a Culture of Driver Safety",
    excerpt:
      "How Ontario Bulk maintains industry-leading safety records through training, technology, and team engagement.",
    image: "https://images.unsplash.com/photo-1590496793929-36417d3117de?q=80&w=800",
    category: "Safety",
    author: "David Thompson",
    date: "November 15, 2023",
    readTime: "5 min read",
    featured: false,
  },
];

export default function BlogPage() {
  const featuredPost = posts.find((post) => post.featured);
  const regularPosts = posts.filter((post) => !post.featured);

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[40vh] flex items-center bg-black">
        <div className="absolute inset-0 noise pointer-events-none" />
        <div className="container relative pt-32 pb-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-12 h-[2px] bg-red-600" />
              <span className="text-sm font-medium uppercase tracking-widest text-red-500">
                Blog
              </span>
            </div>
            <h1 className="heading-display text-white mb-6">
              News & Insights
            </h1>
            <p className="text-xl text-gray-300">
              Industry insights, company news, and expert perspectives on bulk
              transportation and logistics.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      {featuredPost && (
        <section className="py-16 bg-white border-b border-gray-100">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <Link
                href={`/blog/${featuredPost.slug}`}
                className="block aspect-[16/10] overflow-hidden group"
              >
                <div
                  className="w-full h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-700"
                  style={{ backgroundImage: `url(${featuredPost.image})` }}
                />
              </Link>
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="inline-block px-3 py-1 bg-red-100 text-red-700 text-sm font-medium">
                    Featured
                  </span>
                  <span className="text-sm text-gray-500 font-medium">
                    {featuredPost.category}
                  </span>
                </div>
                <h2 className="heading-section text-black mt-2 mb-4">
                  <Link
                    href={`/blog/${featuredPost.slug}`}
                    className="hover:text-red-600 transition-colors"
                  >
                    {featuredPost.title}
                  </Link>
                </h2>
                <p className="text-large text-gray-500 mb-6">
                  {featuredPost.excerpt}
                </p>
                <div className="flex items-center gap-6 text-sm text-gray-400 mb-6">
                  <span className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    {featuredPost.author}
                  </span>
                  <span className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {featuredPost.date}
                  </span>
                  <span className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    {featuredPost.readTime}
                  </span>
                </div>
                <Link
                  href={`/blog/${featuredPost.slug}`}
                  className="btn btn-primary"
                >
                  Read Article
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Posts Grid */}
      <section className="section bg-gray-50">
        <div className="container">
          <h2 className="heading-section text-black mb-12">
            Latest Articles
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularPosts.map((post) => (
              <article
                key={post.slug}
                className="group bg-white overflow-hidden shadow-lg shadow-black/5 hover:shadow-xl transition-shadow duration-300"
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="block aspect-[16/10] overflow-hidden"
                >
                  <div
                    className="w-full h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-700"
                    style={{ backgroundImage: `url(${post.image})` }}
                  />
                </Link>
                <div className="p-6">
                  <span className="text-sm text-red-600 font-medium">
                    {post.category}
                  </span>
                  <h3 className="heading-card text-black mt-2 mb-3">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="hover:text-red-600 transition-colors"
                    >
                      {post.title}
                    </Link>
                  </h3>
                  <p className="text-gray-500 mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-sm text-gray-400">
                    <span>{post.date}</span>
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-center gap-2 mt-12">
            <button className="w-10 h-10 bg-black text-white flex items-center justify-center">
              1
            </button>
            <button className="w-10 h-10 bg-white text-black hover:bg-gray-100 flex items-center justify-center transition-colors">
              2
            </button>
            <button className="w-10 h-10 bg-white text-black hover:bg-gray-100 flex items-center justify-center transition-colors">
              3
            </button>
            <button className="px-4 h-10 bg-white text-black hover:bg-gray-100 flex items-center justify-center gap-2 transition-colors">
              Next
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

    </>
  );
}
