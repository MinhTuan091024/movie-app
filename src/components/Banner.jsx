import React from 'react'
import IconStar from '../assets/star.png'
import ImgItemp from '../assets/temp1.png'
import IconPlay from '../assets/play-button.png'

function Banner() {
  return (
    <div className="w-full h-150 bg-[url('/banner.png')] bg-center bg-no-repeat bg-cover relative">
      <div className='w-full h-full flex items-center justify-center space-x-7.5 p-4 relative z-20'>
        <div className='flex flex-col space-y-5 items-baseline w-[50%]'>
          <p className='text-white bg-linear-to-r from-red-600 to-white text-md py-2 px-3'>TV SHOW</p>
          <div className='flex flex-col space-y-4'>
            <h2 className='text-white text-[40px] font-bold'>Avatar 3</h2>
            <div className='flex items-center space-x-3'>
              <img src={IconStar} alt="star" className='w-7 h-7' />
              <img src={IconStar} alt="star" className='w-7 h-7' />
              <img src={IconStar} alt="star" className='w-7 h-7' />
              <img src={IconStar} alt="star" className='w-7 h-7' />
              <img src={IconStar} alt="star" className='w-7 h-7' />
            </div>
            <p className='text-white'>Avatar: Lửa Và Tro Tàn lấy bối cảnh một năm sau khi gia đình Sully định cư
              tại bộ tộc Metkayina. Jake (Sam Worthington) và Neytiri (Zoe Saldaña) cùng
              các thành viên đang phải vật lộn với nỗi đau sau cái chết của Neteyam (Jamie
              Flatters). Tuy nhiên, thời gian đau buồn không kéo dài lâu khi Đại tá Quaritch
              (Stephen Lang) vẫn sống sót và chuẩn bị một cuộc tấn công quy mô lớn khác.
            </p>
            <div className='flex items-center space-x-4'>
                <button className='p-2 text-white bg-black font-bold text-sm'>
                  Chi tiet
                </button>
                <button className='p-2 text-white bg-red-600 font-bold text-sm'>
                  Xem phim
                </button>
            </div>
          </div>
        </div>
        <div className='w-[50%] flex items-center justify-center'>
          <div className='w-80 h-110 relative group cursor-pointer'>
            <img 
            src={ImgItemp} 
            alt="temp1" 
            className='w-full h-full object-cover'
            />
            <div className='w-full h-full absolute top-0 left-0 flex items-center 
            justify-center backdrop-blur-sm opacity-0 group-hover:opacity-100 
            transition-opacity duration-500 ease-in-out'>
              <img 
              src={IconPlay}
              alt="play-button"
              className='w-16 h-16 relative z-20' 
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  ) 
}

export default Banner

