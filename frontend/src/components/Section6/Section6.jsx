import React from 'react'
import Image from 'next/image'

const Section6 = () => {
  return (
    
    <div className='flex py-10 justify-center bg-slate-100 items-center'>
      <div className='p-5 xl:px-60 lg:px-20 w-full md:px-10 bg-slate-100 flex max-lg:flex-col max-lg:items-center'>

        {/* left section */}

        <div className='w-[25%] max-lg:w-full min-w-[280px] py-16 bg-blue-800 p-8 rounded-xl flex flex-col gap-6'>

          <p className='text-4xl text-white w-1/2 font-semibold'>DEMO Enterprise Solutions</p>

          <p className='text-sm font-semibold  text-white'>
            One India . One Network
          </p>

          <button className='bg-white text-red-500 text-sm font-bold p-4 px-6 w-36'>
            Get In Touch
          </button>

        </div>
        {/* right section */}

        <div className='w-[75%] max-md:w-full fl py-4  flex flex-wrap gap-[1px] max-lg:justify-center'>


          <div className='bg-white xl:min-w-[33%] shadow-sm flex-col w-[250px] max-md:w-[48%] flex px-6 gap-5 py-8 justify-between items-center  '>
            <Image
              src="/Home/q1.png"
              height={100}
              width={100}
              className='h-10  w-12'

            >


            </Image>


            <p className='font-semibold text-center'>Exclusive Pricing</p>

          </div>
       
          <div className='bg-white xl:min-w-[33%] shadow-sm flex-col w-[250px] max-md:w-[49%] flex px-6 gap-5 py-8 justify-between items-center  '>
            <Image
              src="/Home/q2.png"
              height={100}
              width={100}
              className='h-10  w-12'

            >


            </Image>


            <p className='font-semibold text-center'>Exclusive Pricing</p>

          </div>
       
          <div className='bg-white xl:min-w-[33%] shadow-sm flex-col w-[250px] max-md:w-[49%] flex px-6 gap-5 py-8 justify-between items-center  '>
            <Image
              src="/Home/q3.png"
              height={100}
              width={100}
              className='h-10  w-12'

            >


            </Image>


            <p className='font-semibold text-center'>Exclusive Pricing</p>

          </div>
       
          <div className='bg-white xl:min-w-[33%] shadow-sm flex-col w-[250px] max-md:w-[49%] flex px-6 gap-5 py-8 justify-between items-center  '>
            <Image
              src="/Home/q4.png"
              height={100}
              width={100}
              className='h-10  w-12'

            >


            </Image>


            <p className='font-semibold text-center'>Exclusive Pricing</p>

          </div>
       
          <div className='bg-white xl:min-w-[33%] shadow-sm flex-col w-[250px] max-md:w-[49%] flex px-6 gap-5 py-8 justify-between items-center  '>
            <Image
              src="/Home/q5.png"
              height={100}
              width={100}
              className='h-10  w-12'

            >


            </Image>


            <p className='font-semibold text-center'>Exclusive Pricing</p>

          </div>
       
          <div className='bg-white xl:min-w-[33%] shadow-sm flex-col w-[250px] max-md:w-[49%] flex px-6 gap-5 py-8 justify-between items-center  '>
            <Image
              src="/Home/q6.png"
              height={100}
              width={100}
              className='h-10  w-12'

            >


            </Image>


            <p className='font-semibold text-center'>Exclusive Pricing</p>

          </div>
       



        </div>

      </div>
    </div>
  )
}

export default Section6