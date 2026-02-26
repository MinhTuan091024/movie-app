import React from 'react'
import ImgItemp from '../assets/temp1.png'

function MovieList({ title, data = [] }) {
  return (
    <div className="text-white p-10 mb-10">
      <h2 className="uppercase text-xl mb-4">{title}</h2>

      <div className="flex items-center space-x-4 overflow-x-auto">
        {data?.map((item) => (
          <div
            key={item.id}
            className="w-48 h-72 relative group shrink-0"
          >
            <div className="group-hover:scale-105 transition-transform duration-500 ease-in-out w-full h-full cursor-pointer">
              
              <div className="absolute top-0 left-0 w-full h-full bg-black/30" />

              <img
                src={
                  item.poster_path
                    ? `${import.meta.env.VITE_IMG_URL}${item.poster_path}`
                    : ImgItemp
                }
                alt={item.title}
                className="w-full h-full object-cover"
              />

              <div className="absolute bottom-4 left-4">
                <p className="uppercase text-md">
                  {item.title || item.original_title}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MovieList
