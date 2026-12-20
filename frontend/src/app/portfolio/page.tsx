import type { Metadata } from 'next';
import Grid from '@/components/PortfolioGrid';
import Card from '@/components/projectCard';
import CustomLayout from '@/layout/CustomLayout';
import { projects } from '@/lib/data';
import { PageHero } from '@/ui/page-hero';
import CtaBand from '@/components/sections/CtaBand';

export const metadata: Metadata = {
    title: 'Work',
    description: 'Case studies in product development, UI/UX, AI automation and analytics for clients across industries and regions.',
};

const PortfolioPage = () => {
    return (
        <CustomLayout className="bg-[#fcfcfc]">
            <PageHero
                eyebrow="Our work"
                title={<>Stories That Help <br /> Our Services <span className="font-merriweather italic">Flourish</span></>}
                sub="Showcasing the ideas and outcomes behind what we do. Where creativity meets purpose and performance."
            />
            <div className="w-full h-full px-3 md:px-20 2xl:px-40 mx-auto pt-16 md:pt-24">
                <Grid>
                    {projects.map((project) => (
                        <Card key={project.id} project={project} />
                    ))}
                </Grid>
                <p className='text-center text-gray-500 py-20 2xl:py-30 mx-auto'>You&apos;ve reached the end</p>
            </div>
            <CtaBand />
        </CustomLayout>
    )
}

export default PortfolioPage
