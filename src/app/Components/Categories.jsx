import React from 'react'
import Image from 'next/image'
import { CategoriesData } from '../utility/data'
const Categories = () => {
    return (
        <section className='h-auto w-screen flex flex-col items-center mb-[120px] '>
            <div className='max-w-7xl mx-auto text-black w-full flex justify-center mb-[70px] '>
                <div className='text-center '>
                    <h1 className='text-orangeColor font-bold '>Categories</h1>
                    <h1 className='text-[36px] font-bold mt-[20px] '>Top Categories</h1>
                </div>
            </div>

            <div className='flex  gap-[20px]  w-full max-w-[1280px] '>
                {CategoriesData.map((data, index) => (
                    <div key={index} className='bg-blueColor w-[330px] h-auto rounded-[25px] text-black flex flex-col justify-center items-center '>
                        <div className='flex items-center justify-center p-[22px] '>
                            <div>
                                <h1 className='font-medium text-white '>{data.name}</h1>
                            </div>
                        </div>
                        <div className='w-full rounded-[25px] relative'>
                            <Image
                                src={data.image}
                                alt='opt. logo'
                                width={100}
                                height={100}
                                className='w-full rounded-[25px]'
                            />
                        </div>
                    </div>
                ))}


            </div>
        </section>
    )
}

export default Categories