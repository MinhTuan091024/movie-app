import React from "react";

function Footer({ darkMode }) {
  return (
    <footer
      className={`mt-10 px-6 py-10 ${
        darkMode ? "bg-gray-900 text-gray-300" : "bg-gray-200 text-gray-800"
      }`}
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* Logo + mô tả */}
        <div>
          <h2 className="text-2xl font-bold text-red-600 mb-3">Movie</h2>
          <p>
            Website xem và tìm kiếm phim trực tuyến. Dữ liệu được cung cấp bởi
            The Movie Database (TMDB).
          </p>
        </div>

        {/* Địa chỉ */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Liên hệ</h3>
          <p>Dia chi : Luong Kim - Trieu Phong - Quang Tri</p>
          <p>SDT : 0357804535</p>
          <p>Email : 01683283261a@gmail.com</p>
        </div>

        {/* Social */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Mạng xã hội</h3>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-red-500 transition">Facebook</a>
            <a href="#" className="hover:text-red-500 transition">Instagram</a>
            <a href="#" className="hover:text-red-500 transition">YouTube</a>
          </div>
        </div>

      </div>

      {/* Copyright */}
      <div className="text-center mt-8 border-t border-gray-700 pt-6 text-sm">
        © {new Date().getFullYear()} Movie App. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;