import type { Metadata } from 'next';
import { projects } from '@/lib/data';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Check } from 'lucide-react';
import { Button } from '@/ui/button';
import { Label } from '@/ui/label';
import CustomLayout from '@/layout/CustomLayout';
import { Typograph } from '@/ui/typograph';
import { StatRow } from '@/ui/stat-row';
import { ImageContainer } from './feature/ImageContainer';
import { DesignStrategy } from './feature/DesingStrategy';
import CtaBand from '@/components/sections/CtaBand';

export async function generateStaticParams() {
   return projects.map((project) => ({
      slug: [project.slug],
   }));
}

interface ProjectPageProps {
   params: Promise<{ slug: string[] }>;
}

const findProject = (slug?: string[]) => (slug?.length ? projects.find((p) => p.slug === slug[0]) : undefined);

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
   const project = findProject((await params).slug);
   if (!project) return {};
   return { title: `${project.title} Case Study`, description: project.description };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
   const project = findProject((await params).slug);
   if (!project) notFound();

   return (
      <CustomLayout className="bg-[#fcfcfc]">
         <div className="w-full h-full mx-auto py-10 md:py-20 px-3 md:px-20 2xl:px-40">
            <Link href="/portfolio" className="flex items-center gap-2 text-sm text-gray-500 hover:text-blue-700 w-fit">
               <ArrowLeft className="size-4" /> All work
            </Link>
            <div className="relative w-full py-12 md:py-20 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10 lg:gap-16">
               <div className='lg:w-1/2 flex flex-col items-start gap-6 md:gap-10'>
                  <Typograph variant="heading" className="pt-0 md:pt-0 text-start text-5xl">
                     {project.title}
                  </Typograph>
                  <div className="flex flex-wrap gap-2 lg:w-2/3">
                     {project.services?.map((service, index) => (
                        <Label key={index} text={service} />
                     ))}
                  </div>
               </div>
               <div className='lg:w-1/2 flex flex-col gap-5'>
                  <div className="flex gap-8 text-sm">
                     {project.industry && (
                        <div><p className="text-gray-400 uppercase tracking-widest text-xs">Industry</p><p className="text-gray-900 font-telegraf">{project.industry}</p></div>
                     )}
                     {project.region && (
                        <div><p className="text-gray-400 uppercase tracking-widest text-xs">Region</p><p className="text-gray-900 font-telegraf">{project.region}</p></div>
                     )}
                  </div>
                  <Typograph className="h-fit w-full text-lg leading-relaxed">
                     {project.description}
                  </Typograph>
                  {project.url && (
                     <Button asChild className="w-fit">
                        <a href={project.url} target="_blank" rel="noreferrer">View Website</a>
                     </Button>
                  )}
               </div>
            </div>
            <ImageContainer image={project.image[0]} />
            {project.results && (
               <div className="w-full py-16 md:py-20">
                  <StatRow items={project.results} />
               </div>
            )}
            <div className="w-full lg:w-2/3 mx-auto h-full flex flex-col gap-3">
               <Typograph variant="subheading">Insights</Typograph>
               <Typograph variant="paragraph" className="text-xl md:text-2xl">
                  {project.insights}
               </Typograph>
            </div>
            {project.features && (
               <div className="w-full lg:w-2/3 mx-auto flex flex-col gap-6">
                  <Typograph variant="subheading">Key Features</Typograph>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                     {project.features.map((f) => (
                        <li key={f} className="flex items-start gap-3 p-5 bg-white border border-gray-200 font-telegraf text-gray-800">
                           <Check className="size-5 text-blue-600 shrink-0 mt-0.5" /> {f}
                        </li>
                     ))}
                  </ul>
               </div>
            )}
            <DesignStrategy project={project} />
         </div>
         <CtaBand />
      </CustomLayout>
   );
}
