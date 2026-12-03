'use client'
import Image from 'next/image'
import { Roboto_Slab, Poppins } from 'next/font/google'
import Link from 'next/link'
import { CarouselProvider, Slider, Slide, ButtonBack, ButtonNext } from 'pure-react-carousel';
import 'pure-react-carousel/dist/react-carousel.es.css';
import { ChevronLeft } from 'lucide-react'

 

 
import { useRouter } from 'next/navigation'

const poppins = Poppins({
    weight: ['400', '500', '900', '700'],
    style: ['normal', 'italic'],
    subsets: ['latin'],
    display: 'swap',
})

function formatPrice(price: number): string {
    return '₹' + price?.toLocaleString('en-IN');
}

const roboto_slab = Roboto_Slab({
    weight: ['400', '500', '900', '700'],
    style: ['normal'],
    subsets: ['latin'],
    display: 'swap',
})

const Card = ({ data }: { data: any }) => {

    const router = useRouter();



   

    // {console.log(data,"card")}
    // console.log(data.price != null ? data.price.toLocaleString() : "Price is not available");
    // {typeof(data.price)}
    // console.log(data.startingPrice)
    
    // const storedProperties = localStorage.getItem('recentProperties');
    // console.log(storedProperties)

    return (
        <div className={` flex flex-col gap-[2px] shadow-sm shadow-neutral-400 rounded-xl overflow-hidden`}>
            <CarouselProvider
                naturalSlideWidth={100}
                naturalSlideHeight={70}
                totalSlides={data?.images?.length}
                infinite={true}
            >
                <div className="relative group">
                    <Slider>
                        {
                            data?.images && data?.images?.map((item: any, i: any) => (
                                <Slide key={i} index={i} className="h-[260px] w-full relative bg-slate-100 overflow-hidden group">
                                    <Image
                                        src={item}
                                        alt={data?.name}
                                        fill={true}
                                        className="object-cover group-hover:scale-110 duration-500"
                                    />
                                </Slide>
                            ))
                        }

                    </Slider>
                    <ButtonBack className="absolute left-2 top-1/2 rounded-full p-1 bg-white text-black h-8 w-8 hidden group-hover:block duration-200">
                        <ChevronLeft className="h-5 w-5" />
                    </ButtonBack>
                    <ButtonNext className="absolute right-2 top-1/2 rounded-full p-1 bg-white text-black h-8 w-8 hidden group-hover:block duration-200">
                        <ChevronLeft className="h-5 w-5 rotate-180 ml-1" />
                    </ButtonNext>
                </div>
            </CarouselProvider>
            <div  className='p-3'>


            <Link href={`/managed-office/${data?.slug}`}>
                <h2 className="text-sm font-bold pt-2 tracking-wider ">
                    {data?.name}
                </h2>
            </Link>

            <Link href={`/managed-office/${data?.slug}`}>
                <p className="text-[13px] font-[400] tracking-wide">
                    {data?.address}
                </p>
            </Link>

            <Link href={`/managed-office/${data?.slug}`} >
                <p className={`text-sm font-[500] tracking-wide ${roboto_slab.className}`}>
                    {/* {formatPrice(data?.price)} */}
                    {data.startingPrice}
                    
                    {" "} / month
                </p>
            </Link>

            <Link href={`/${data?.type}/${data?.slug}`} >
                <div className="text-[13px] w-full border-[1.4px] border-black rounded-xl py-3 px-2 font-bold mt-2 tracking-wider cursor-pointer grid place-items-center shadow-md">
                  Enquiry Now 
                </div>
            </Link>

            </div>
        </div>
    )
}

export default Card;