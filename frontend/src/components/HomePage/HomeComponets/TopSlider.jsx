"use client"
import Image from 'next/image';
import React, { useState, useRef, useEffect } from 'react';
import { Hind, Montserrat } from "next/font/google";
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from "yup";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormMessage,
} from "@/components/ui/form"

const mont = Montserrat({
    weight: ['400', '500', '300', '600', '700'],
    style: ['normal'],
    subsets: ['latin'],
    display: 'swap',
})

const schema = yup
    .object().shape({
        text: yup.string().required(`field can't be empty!`),
    });


const TopSlider = ({ slides }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const handleNext = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
    };

    const handlePrevious = () => {
        setCurrentIndex((prevIndex) => (prevIndex - 1 + slides.length) % slides.length);
    };

    const handleDotClick = (index) => {
        setCurrentIndex(index);
    };

    const router = useRouter();

    let form = useForm({
        resolver: yupResolver(schema),
        defaultValues: {
            text: '',
        },
    });

    const formRef = useRef(null);
    useEffect(() => {
        const handleClickOutsideForm = (event) => {
            if (formRef.current && !formRef.current.contains(event.target)) {
                form.clearErrors();
            }
        };

        document.addEventListener('click', handleClickOutsideForm);

        return () => {
            document.removeEventListener('click', handleClickOutsideForm);
        };
    }, [formRef, form]);

    const processForm = async (data) => {
        let { text } = data;
        text = text?.trim();
        router.push(`/search/${text}`)
    }

    return (
        <div className="relative w-full h-[90vh] overflow-hidden">
            {slides.map((slide, index) => (
                <div
                    key={index}
                    className={`absolute top-0 left-0 w-full h-full flex items-center ${mont.className} justify-center transition-opacity duration-500 ${index === currentIndex ? 'opacity-100' : 'opacity-0'
                        }`}
                    style={{ transitionDuration: '0.5s', transitionProperty: 'opacity' }}
                >
                    <div className="text-xl bg-white p-0 h-screen w-full relative rounded-md">
                        <div className="relative w-full h-full">
                            {/* Image with black tint overlay */}
                            <Image
                                // layout="fill"
                                fill={true}
                                alt="img"
                                src={slide.imgURL}
                                className="w-full h-full object-cover object-center"
                            />
                            <div className="absolute top-0 left-0 w-full h-full bg-black opacity-60 "></div>
                        </div>

                        <div className='absolute w-[90%]  md:w-[50vw] flex flex-col md:gap-16 gap-6 md:top-[50%] top-[40%] left-[50%] -translate-x-[50%] -translate-y-[50%] z-10 text-white'>
                            <p className='m-0 md:text-center z-30 text-white lg:text-6xl md:text-4xl text-3xl font-extrabold'>
                                Comfortable
                                <br />
                                coworking space.
                            </p>

                            <div className='w-full flex flex-col md:gap-2 gap-5 max-md:pr-4'>
                                <p className='md:text-sm md:font-semibold font-extralight text-xs'>
                                    Enter an address, city, neighborhood or ZIP code
                                </p>
                                <Form {...form}>
                                    <form
                                        ref={formRef}
                                        onSubmit={form.handleSubmit(processForm)}
                                    >
                                        <FormField
                                            control={form.control}
                                            name="text"
                                            render={(
                                                { field }
                                            ) => (
                                                <FormItem
                                                    className="flex-1 w-full"
                                                >
                                                    <FormControl>
                                                        <input
                                                            className='w-full text-black rounded-md md:h-12 h-10 p-4 px-6 focus:outline-none'
                                                            placeholder='Noida, UP'
                                                            {...field}
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </form>
                                </Form>
                            </div>
                        </div>
                    </div>

                </div>
            ))}
            <div className="absolute md:right-20 right-3 top-1/2 transform -translate-y-1/2 flex flex-col space-y-2">
                {slides.map((_, index) => (
                    <span
                        key={index}
                        className={`md:w-3 md:h-3 h-2 w-2 rounded-full cursor-pointer  ${index === currentIndex ? 'bg-blue-500' : 'bg-transparent  border-[1px]  border-white'}`}
                        onClick={() => handleDotClick(index)}
                    />
                ))}
            </div>
            {/* <button onClick={handlePrevious} className="absolute left-4 bottom-20 bg-gray-700 text-white px-3 py-1 rounded-md">
        Previous
      </button>
      <button onClick={handleNext} className="absolute left-4 bottom-4 bg-gray-700 text-white px-3 py-1 rounded-md">
        Next
      </button> */}
        </div>
    );
};

export default TopSlider;
