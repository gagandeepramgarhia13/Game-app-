import React from 'react'
import Image from 'next/image'
import '../utility/data.js'
import { TrendingData } from '../utility/data.js'
const TrendingGames = () => {
  return (
    <section className='h-auto w-screen flex flex-col items-center mb-[120px] '>
      <div className='max-w-7xl mx-auto text-black w-full mt-[60px] flex justify-between items-center mb-[70px] '>
        <div>
          <h1 className='text-orangeColor font-bold '>TRENDING</h1>
          <h1 className='text-[36px] font-bold mt-[20px] '>Trending Games</h1>
        </div>
        <div>
          <button className='rounded-[25px] ml-[20px] text-[14px] text-white p-[0px,30px] font-medium  bg-orangeColor w-[121px] h-[50px] transition duration-[0.3s] hover:bg-[#2D80FA]'>
            VIEW ALL
          </button>
        </div>
      </div>

      <div className='flex  gap-[20px]  w-full max-w-[1280px] '>
        {TrendingData.map((data, index) => (
          <div key={index} className='bg-[#EEEEEE] w-[330px] h-auto rounded-[25px] text-black flex flex-col justify-center items-center gap-[25px]'>
            <div className='w-full rounded-[25px] relative'>
              <Image
                src={data.image}
                alt='opt. logo'
                width={100}
                height={100}
                className='w-full rounded-[25px]'
              />
              {/* Price tag */}
              <div className='absolute top-[17px] right-[18px] bg-blueColor text-white px-[15px] py-[6px] rounded-[10px] shadow-lg'>
                <div className='text-[14px] text-end '>
                  <del>{data.deletionprice}</del>
                </div>
                <div className='text-[17px] font-bold  '>
                  {data.price}
                </div>
              </div>
            </div>
            <div className='flex items-center justify-between w-[85%] pb-[20px]'>
              <div>
                <span className='text-[14px] text-[#7a7a7a]'>{data.category}</span>
                <h1 className='font-medium'>{data.name}</h1>
              </div>
              <div className='bg-orangeColor p-[9px] rounded-[50%]'>
                <Image src={data.shoppingBag} width={20} height={20} className='' />
              </div>
            </div>
          </div>
        ))}


      </div>
    </section>
  )
}

export default TrendingGames
