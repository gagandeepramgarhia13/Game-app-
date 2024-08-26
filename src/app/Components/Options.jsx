import React from 'react'
import Image from 'next/image'
import { CardSVG } from '../utility/data'

const Options = () => {
    return (
        <section className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[30px] mx-auto relative bottom-[80px] w-full max-w-[1240px]'>
            {CardSVG.map((items, index) => (
                <div key={index} className='bg-white shadow-cardShadow w-[306px] h-auto p-[30px] rounded-[25px] text-black flex flex-col justify-center items-center gap-[25px] font-bold text-[17px] '>
                    <Image src={items.logo} alt='opt. logo' width={90} height={90} className='bg-cardSVGcolor hover:bg-orangeColor transition duration-[0.2s] rounded-full p-[12px] ' />
                    <h1>{items.heading}</h1>
                </div>
            ))}
        </section>
    )
}

export default Options
