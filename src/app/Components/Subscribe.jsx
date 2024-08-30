import React from 'react'
const Subscribe = () => {
    return (
        <section className='h-auto w-screen flex justify-center items-center mb-[120px] text-black ' >

            {/* first card */}
            <div className='bg-grayColor p-[80px] w-auto h-auto rounded-[25px] mr-[30px] relative left-[184px] top-[100px] '>
                <div className='w-[342px] '>
                    <h6 className='text-orangeColor font-bold text-[15px]  ' >OUR SHOP</h6>
                    <h1 className='text-[36px] font-bold mt-[20px] leading-[44px] mb-[50px] '>Go Pre-Order Buy & Get Best <span className='text-blueColor '>Prices</span> For You!</h1>
                    <p className='font-semibold text-[16px] my-[50px] '>Lorem ipsum dolor consectetur adipiscing, sed do eiusmod tempor incididunt.</p>
                    <button className='bg-orangeColor text-white text-[14px] font-semibold h-[50px] leading-50px px-[30px] rounded-[25px] '>
                        SHOP NOW
                    </button>
                </div>
            </div>

            {/* second card */}
            <div className='bg-[url("/subscribe/cta-bg.jpg")] rounded-[25px] w-[550px] h-[510px] ' ></div>

            {/* third card */}
            <div className='bg-grayColor p-[80px] w-auto h-auto rounded-[25px] mr-[30px] relative right-[158px] top-[125px] '>
                <div className='w-[342px] '>
                    <h6 className='text-orangeColor font-bold text-[15px]  ' >OUR SHOP</h6>
                    <h1 className='text-[36px] font-bold mt-[20px] leading-[44px] mb-[50px] '>Get Up To $100 Off Just Buy <span className='text-blueColor '>Subscribe</span> Newsletter!</h1>
                </div>
                <div>
                    <input type="text" placeholder='Your email...' className='w-[258px] text-black h-[50px] rounded-3xl pl-[22px]' />
                    <button className='w-[150px] h-[50px] relative right-[45px] hover:bg-blueColor transition duration-[0.3s] rounded-3xl bg-orangeColor text-white '>Subscribe Now</button>
                </div>
            </div>

        </section>
    )
}

export default Subscribe