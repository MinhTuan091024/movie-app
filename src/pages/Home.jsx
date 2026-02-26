import React from "react";

function Home() {
  return (
    <div className="p-10 text-center">
      <h2 className="text-4xl font-bold mb-6 text-red-600">
        Chào mừng đến với Movie App 🎬
      </h2>

      <p className="text-lg mb-4">
        Khám phá hàng nghìn bộ phim hấp dẫn từ nhiều thể loại khác nhau.
      </p>

      <p className="text-lg mb-4">
        Bạn có thể tìm kiếm phim, xem thông tin chi tiết và lưu phim yêu thích.
      </p>

      <div className="mt-8">
        <p className="text-xl font-semibold">
          Xem các bộ phim nổi bật ngay bên dưới!
        </p>
      </div>
    </div>
  );
}

export default Home;