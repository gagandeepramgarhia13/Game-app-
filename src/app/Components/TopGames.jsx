import React from 'react'
import Image from 'next/image'
import { TopGamesData } from '../utility/data'

const TopGames = () => {
    return (
        <section className='h-auto my-[120px] rounded-[150px] w-screen flex flex-col items-center bg-grayColor mt-[60px] pt-[60px] pb-[100px] '>
            <div className='max-w-7xl mx-auto text-black w-full  flex justify-between items-center  '>
                <div>
                    <h1 className='text-orangeColor font-bold '>Top Games</h1>
                    <h1 className='text-[36px] font-bold mt-[20px] '>Most Played</h1>
                </div>
                <div>
                    <button className='rounded-[25px] ml-[20px] text-[14px] text-white p-[0px,30px] font-medium  bg-orangeColor w-[121px] h-[50px] transition duration-[0.3s] hover:bg-blueColor'>
                        VIEW ALL
                    </button>
                </div>
            </div>

            <div className='flex  gap-[20px] py-[70px] w-full max-w-[1280px] '>
                {TopGamesData.map((data, index) => (
                    <div key={index} className='bg-white w-[330px] h-auto rounded-[25px] text-black flex flex-col justify-center items-center gap-[25px]'>
                        <div className='w-full rounded-[25px] relative'>
                            <Image
                                src={data.image}
                                alt='opt. logo'
                                width={100}
                                height={100}
                                className='w-full rounded-[25px]'
                            />
                            
                        </div>
                        <div className='flex flex-col items-center justify-between w-[85%] '>
                            <div>
                                <span className='text-[14px] text-[#7a7a7a]'>{data.category}</span>
                                <h1 className='font-medium'>{data.name}</h1>
                            </div>
                            <div className='bg-orangeColor relative bottom-[-17px] text-white font-semibold text-[15px] py-[7px] px-[12px] rounded-[20px]'>
                                <button>EXPLORE</button>
                            </div>
                        </div>
                    </div>
                ))}


            </div>
        </section>
    )
}

export default TopGames