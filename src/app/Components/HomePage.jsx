import React from 'react'
import Image from 'next/image'
const HomePage = () => {
  return (

    // bg-[url("/homePage/homeBG.jpg")] rounded-[0px_0px_150px_150px] baad ch set krna eh
    <section className='bg-black bg-no-repeat	bg-cover bg-center rounded-[0px_0px_150px_150px] h-[900px] flex items-center justify-center '>
      <div className='max-w-[1280px]  mx-auto flex items-center pb-[50px] '>

        {/* left div */}
        <div className='text-white w-[50%] '>
          <h1 className='text-[20px] '>WELCOME TO LUGX</h1>
          <h1 className='text-[48px] font-bold mt-[20px] mb-[40px] '>BEST GAMING SITE EVER!</h1>
          <div className=' relative left-[137px] bottom-[50px] '>
            <Image src='/homePage/lineDesign.png' alt="lineDesign" width={200} height={200} objectFit="cover" />
          </div>
          <p className='leading-8 mb-[70px] font-extralight '>LUGX Gaming is free Bootstrap 5 HTML CSS website template for your gaming websites. You can download and use this layout for commercial purposes. Please tell your friends about TemplateMo.</p>
          <div>
            <input type="text" placeholder='Type something...' className='w-[450px] text-black h-[50px] rounded-3xl pl-[22px] ' />
            <button className='w-[150px] h-[50px] relative right-[150px] hover:bg-blueColor transition duration-[0.3s] rounded-3xl bg-orangeColor '>SEARCH NOW</button>
          </div>
        </div>

        {/* right div  */}
        <div className='w-[50%] flex justify-end '>
          <div className='absolute rounded-[25px] bg-blueColor text-[22px] font-bold py-[4px] px-[15px] top-[197px] right-[105px] '>$22</div>
          <Image
            src="/homePage/banner-image.jpg"
            alt="hero image"
            width={416}
            height={400}
            objectFit="cover"
            className='rounded-[25px] '
          />
          <div className='absolute top-[625px] right-[435px] rounded-full bg-orangeColor text-[28px] font-bold w-[100px] h-[100px] text-center leading-[100px]  '>-40%</div>

        </div>
      </div>
    </section>
  )
}

export default HomePage

