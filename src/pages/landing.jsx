import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

import {
  Carousel,
  CarouselContent,
  CarouselItem
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import companies from "../data/companies.json";
import faqs from "../data/faqs.json";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from "@/components/ui/accordion";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Landing = () => {
  return (
    <div>
      <main className='flex flex-col gap-10 sm:gap-20 py-10 sm:py-20'>
        {/* Hero Section */}
        <section className='text-center'>
          <h1 className='flex flex-col items-center justify-center gradient-title text-4xl font-extrabold sm:text-6xl lg:text-8xl tracking-tighter py-4'>
            {" "}
            Find Your Dream Job{" "}
            <span className='flex items-center gap-2 sm:gap-6'>
              and get{" "}
              <img
                src='/logo-dark.png'
                alt='hirexlogo'
                className='h-14 sm:h-24 lg:32'
              />
            </span>
          </h1>
          <p className='text-gray-300 sm:mt-4 text-xs sm:text-xl'>
            Explore thousands of job lisitings or find the perfect candidates
          </p>
        </section>
        {/* Buttons from shadcn */}
        <div className='flex gap-6 justify-center'>
          <Link to='/jobs'>
            <Button variant='blue' size='xl'>
              Find Jobs
            </Button>
          </Link>
          <Link to='/postJob'>
            <Button size='xl' variant='destructive'>
              Post Jobs
            </Button>
          </Link>
        </div>

        {/* Carousel */}
        <Carousel
          plugins={[Autoplay({ delay: 2000, stopOnInteraction: true })]}
          className='w-full max-w-5xl mx-auto'
        >
          <CarouselContent className='flex gap-6 sm:gap-2 items-center'>
            {companies.map(({ name, id, path }) => {
              return (
                <CarouselItem
                  key={id}
                  className='basis-1/2 sm:basis-1/3 lg:basis-1/5'
                >
                  <img
                    src={path}
                    alt={name}
                    className='h-9 object-contain grayscale hover:grayscale-0 transition sm:h-14'
                  />
                </CarouselItem>
              );
            })}
          </CarouselContent>
        </Carousel>

        {/* banner */}
        <img src='/banner.jpg' className='w-full' />

        <section className='flex justify-center sm:basis-1/2 gap-20 sm:gap-2 '>
          {/* card components */}
          <Card>
            <CardHeader>
              <CardTitle>Job-Seekers</CardTitle>
            </CardHeader>
            <CardContent>
              <p className=''>
                Search and apply for your dream job, track applications, and
                more.{" "}
              </p>
            </CardContent>
          </Card>

          {/* another card component  */}
          <Card>
            <CardHeader>
              <CardTitle>Employers</CardTitle>
            </CardHeader>
            <CardContent>
              <p>
                Post jobs, manage applications, and find the best candidates.
              </p>
            </CardContent>
          </Card>
          
        </section>
        
        {/* Accordians */}
          <Accordion type='single' collapsible>
            {faqs.map((faq, index)=> {
             return ( <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger>{faq.question}</AccordionTrigger>
              <AccordionContent>
                {faq.answer}
              </AccordionContent>
            </AccordionItem>)
            })}
          </Accordion>
      </main>
    </div>
  );
};

export default Landing;
