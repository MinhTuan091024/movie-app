import React from "react";

function About() {
  return (
    <div className="p-10 max-w-4xl mx-auto">
      <h2 className="text-4xl font-bold mb-6 text-red-600">
        Giới thiệu về Movie App
      </h2>

      <p className="mb-4 text-lg">
        Movie App là một ứng dụng web được xây dựng bằng ReactJS,
        cho phép người dùng tìm kiếm và khám phá các bộ phim mới nhất.
      </p>

      <p className="mb-4 text-lg">
        Dữ liệu phim được cung cấp bởi The Movie Database (TMDB).
      </p>

      <h3 className="text-2xl font-semibold mt-8 mb-4">
        Công nghệ sử dụng
      </h3>

      <ul className="list-disc pl-6 space-y-2 text-lg">
        <li>ReactJS</li>
        <li>React Router</li>
        <li>Tailwind CSS</li>
        <li>Fetch API</li>
        <li>LocalStorage (Lưu phim yêu thích)</li>
      </ul>
    </div>
  );
}

export default About;