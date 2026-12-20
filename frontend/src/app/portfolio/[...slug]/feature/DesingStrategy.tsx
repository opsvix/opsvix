'use client'

import { Typograph } from "@/ui/typograph"
import { Carousel } from "react-glide-carousel"
import { Project } from "@/lib/types"

export const DesignStrategy = ({ project }: { project: Project }) => {
    return (
        <div className='flex flex-col lg:flex-row lg:h-[400px] gap-5 mt-20 md:mt-40'>
            <div className="lg:w-1/3 h-full flex flex-col gap-3 bg-linear-to-br from-blue-50 to-blue-100 border border-blue-200 p-8 md:p-10">
                <Typograph variant="tittle" className="pl-0 text-blue-900 font-telegraf text-2xl">Design Strategy</Typograph>
                <Typograph>
                    {project.design_strategy}
                </Typograph>
            </div>
            <div className="lg:w-2/3 h-72 lg:h-full">
                <Carousel
                    items={project.image}
                    autoPlay
                    interval={5000}
                    className="w-full h-full"
                />
            </div>
        </div>
    )
}
