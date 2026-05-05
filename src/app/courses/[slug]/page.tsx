import { notFound } from "next/navigation";
import { courses } from "@/lib/courses";
import Navbar from "@/components/Navbar";

export function generateStaticParams() {
  return courses.map((course) => ({
    slug: course.slug,
  }));
}

export default function CoursePage({ params }: { params: { slug: string } }) {
  const course = courses.find((c) => c.slug === params.slug);

  if (!course) {
    notFound();
  }

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: "var(--background)" }}
    >
      <Navbar />

      {/* Hero Section */}
      <div className="relative h-[50vh] overflow-hidden pt-20">
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, var(--background) 0%, transparent 100%)",
          }}
        />
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-sm font-medium mb-4"
            style={{
              backgroundColor: "var(--badge-bg, rgba(99,91,255,0.08))",
              color: "#635bff",
            }}
          >
            {course.tag}
          </span>
          <h1
            className="text-4xl md:text-6xl font-bold"
            style={{ color: "var(--nav-color)" }}
          >
            {course.title}
          </h1>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div
            className="px-4 py-3 rounded-xl text-center"
            style={{
              backgroundColor: "var(--card-bg, rgba(128,128,128,0.08))",
            }}
          >
            <div className="text-2xl font-bold" style={{ color: "#635bff" }}>
              {course.duration}
            </div>
            <div
              className="text-xs mt-1"
              style={{ color: "var(--nav-color)", opacity: 0.6 }}
            >
              Duration
            </div>
          </div>
          <div
            className="px-4 py-3 rounded-xl text-center"
            style={{
              backgroundColor: "var(--card-bg, rgba(128,128,128,0.08))",
            }}
          >
            <div className="text-2xl font-bold" style={{ color: "#635bff" }}>
              {course.level}
            </div>
            <div
              className="text-xs mt-1"
              style={{ color: "var(--nav-color)", opacity: 0.6 }}
            >
              Level
            </div>
          </div>
          <div
            className="px-4 py-3 rounded-xl text-center"
            style={{
              backgroundColor: "var(--card-bg, rgba(128,128,128,0.08))",
            }}
          >
            <div className="text-2xl font-bold" style={{ color: "#635bff" }}>
              {course.lessons}
            </div>
            <div
              className="text-xs mt-1"
              style={{ color: "var(--nav-color)", opacity: 0.6 }}
            >
              Lessons
            </div>
          </div>
          <div
            className="px-4 py-3 rounded-xl text-center"
            style={{
              backgroundColor: "var(--card-bg, rgba(128,128,128,0.08))",
            }}
          >
            <div className="text-2xl font-bold" style={{ color: "#635bff" }}>
              {course.timeline}
            </div>
            <div
              className="text-xs mt-1"
              style={{ color: "var(--nav-color)", opacity: 0.6 }}
            >
              Rating
            </div>
          </div>
        </div>

        {/* Price & Students */}
        <div
          className="flex items-center justify-between mb-8 p-4 rounded-xl border"
          style={{
            backgroundColor: "var(--card-bg, rgba(128,128,128,0.08))",
            borderColor: "var(--card-border, rgba(128,128,128,0.12))",
          }}
        >
          <div>
            <span
              className="text-sm"
              style={{ color: "var(--nav-color)", opacity: 0.6 }}
            >
              Price
            </span>
            <div className="text-3xl font-bold" style={{ color: "#635bff" }}>
              {course.price}
            </div>
          </div>
          <div className="text-right">
            <span
              className="text-sm"
              style={{ color: "var(--nav-color)", opacity: 0.6 }}
            >
              Enrolled Students
            </span>
            <div
              className="text-xl font-semibold"
              style={{ color: "var(--nav-color)" }}
            >
              {course.students.toLocaleString()}
            </div>
          </div>
        </div>

        {/* Description */}
        <h2
          className="text-2xl font-bold mb-4"
          style={{ color: "var(--nav-color)" }}
        >
          About This Course
        </h2>
        <p
          className="text-lg leading-relaxed mb-12"
          style={{ color: "var(--nav-color)", opacity: 0.8 }}
        >
          {course.fullDescription}
        </p>

        {/* CTA */}
        <button
          className="w-full md:w-auto px-8 py-4 rounded-xl text-white font-semibold text-lg cursor-pointer transition-transform duration-500 ease-out hover:scale-105 active:scale-95"
          style={{ backgroundColor: "#635bff" }}
        >
          Enroll Now — {course.price}
        </button>
      </div>
    </div>
  );
}
