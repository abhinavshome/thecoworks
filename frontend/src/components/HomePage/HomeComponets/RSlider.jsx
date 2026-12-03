import Marquee from "react-fast-marquee";
import Image from 'next/image';

const RSlider = () => {
    return (
       
            <Marquee className=''>

                <div className='bg-transparent py-10 flex  '>

                    <div className=' flex flex-col justify-center items-center  transparent'>

                        <div className='h-36 w-36 rotate-[45deg] rounded-xl bg-white overflow-hidden'>

                            <Image src="/cus/c1.png" layout='fill' alt='img' className='rotate-[-45deg] object-contain'></Image>

                        </div>

                        <div className='flex  gap-24'>

                            <div className='h-36 w-36 rotate-[45deg]  rounded-xl overflow-hidden bg-white'>
                                <Image src="/cus/c2.png" layout='fill' alt='img' className='rotate-[-45deg] object-contain'></Image>

                            </div>
                            <div className='h-36 w-36 rotate-[45deg]  rounded-xl overflow-hidden bg-white'>
                                <Image src="/cus/c3.png" layout='fill' alt='img' className='rotate-[-45deg] object-contain'></Image>

                            </div>

                        </div>





                    </div>


                    <div className='  flex flex-col-reverse justify-center -ml-1 items-center  bg-transparent'>

                        <div className='h-36 w-36 rotate-[45deg] rounded-xl bg-white overflow-hidden'>

                            <Image src="/cus/c4.png" layout='fill' alt='img' className='rotate-[-45deg] object-contain'></Image>

                        </div>

                        <div className='flex  gap-24'>

                            <div className='h-36 w-36 rotate-[45deg]  rounded-xl overflow-hidden bg-white'>
                                <Image src="/cus/c5.png" layout='fill' alt='img' className='rotate-[-45deg] object-contain'></Image>

                            </div>
                            <div className='h-36 w-36 rotate-[45deg]  rounded-xl overflow-hidden bg-white'>
                                <Image src="/cus/c6.png" layout='fill' alt='img' className='rotate-[-45deg] object-contain'></Image>

                            </div>

                        </div>





                    </div>
                    <div className=' flex flex-col justify-center items-center  transparent'>

                        <div className='h-36 w-36 rotate-[45deg] bg-white rounded-xl overflow-hidden'>

                            <Image src="/cus/c7.png" layout='fill' alt='img' className='rotate-[-45deg] object-contain'></Image>

                        </div>

                        <div className='flex  gap-24'>

                            <div className='h-36 w-36 rotate-[45deg]  rounded-xl overflow-hidden bg-white'>
                                <Image src="/cus/c8.png" layout='fill' alt='img' className='rotate-[-45deg] object-contain'></Image>

                            </div>
                            <div className='h-36 w-36 rotate-[45deg]  rounded-xl overflow-hidden bg-white'>
                                <Image src="/cus/c9.png" layout='fill' alt='img' className='rotate-[-45deg] object-contain'></Image>

                            </div>

                        </div>





                    </div>


                    <div className=' flex flex-col-reverse justify-center -ml-1 items-center  bg-transparent'>

                        <div className='h-36 w-36 rotate-[45deg] rounded-xl bg-white overflow-hidden'>

                            <Image src="/cus/c10.png" layout='fill' alt='img' className='rotate-[-45deg] object-contain'></Image>

                        </div>

                        <div className='flex  gap-24'>

                            <div className='h-36 w-36 rotate-[45deg]  rounded-xl overflow-hidden bg-white'>
                                <Image src="/cus/c1.png" layout='fill' alt='img' className='rotate-[-45deg] object-contain'></Image>

                            </div>
                            <div className='h-36 w-36 rotate-[45deg]  rounded-xl overflow-hidden bg-white'>
                                <Image src="/cus/c2.png" layout='fill' alt='img' className='rotate-[-45deg] object-contain'></Image>

                            </div>

                        </div>





                    </div>


                </div>






            </Marquee>
      
    )
}

export default RSlider