import * as React from "react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { TemplateCard } from "./template-card";
import { templates } from "@/data/templates";
import { Button } from "./ui/button";
import { IconGithub } from "@/icons/github";

export function TemplatesSection() {
  return (
    <>
      {/* Templates Section */}
      <div className="sm:py-18 container relative mx-auto px-6 py-16 md:py-24 lg:px-16 lg:py-24 xl:px-20 xl:pt-32 !pb-0">
        <div className="text-center flex flex-col items-center">
          <h3 className="text-4xl font-medium text-center mb-4">Get started with Algorand templates</h3>
          <p className="text-center text-muted-foreground p max-w-[300px] md:max-w-none mb-4">
            Jumpstart your project with these Algorand + SIWA templates.
          </p>
          <div className="flex justify-center gap-2 py-4">
            <Button asChild variant="secondary" className="mx-auto">
              <a
                target="_blank"
                href="https://github.com/headline-design/avmkit/tree/main/templates"
              >
                Official Github Repository
                <IconGithub className="w-4 h-4 ml-2" />
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Carousel */}
      <div className="sm:py-18 container relative mx-auto py-16 md:py-24 lg:px-16 lg:py-24 xl:px-20 w-full !px-0 lg:!px-16 xl:!px-20 !pb-0 mb-16 md:mb-12 lg:mb-12 !pt-6 max-w-[1400px]">
        {/* Mobile */}
        <div className="lg:hidden overflow-x-auto scrollbar-hide !px-6 w-full overflow-visible">
          <Carousel className="max-w-full grid  ">
            <CarouselContent className="-ml-1 py-4">
              {templates.map((template, index) => (
                <CarouselItem
                  key={index}
                  className="min-w-[250px] max-w-[350px] pl-1 basis-3/4 lg:basis-1/4 mr-3"
                >
                  <TemplateCard
                    key={index}
                    name={template.name}
                    description={template.description}
                    StackIcon={template.icon}
                    StackIcon2={template.icon2}
                    stackCount={template.stackCount}
                    ssrBadge={template.ssrBadge}
                    link={template.link}
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
        {/* Desktop */}
        <div className="hidden lg:grid grid-cols-12 gap-5 mt-4">
          {templates.map((template, index) => (
            <div
              className="col-span-12 h-full lg:col-span-6 xl:col-span-4 flex items-stretch"
              key={index}
            >
              <TemplateCard
                key={index}
                name={template.name}
                description={template.description}
                StackIcon={template.icon}
                StackIcon2={template.icon2}
                stackCount={template.stackCount}
                ssrBadge={template.ssrBadge}
                link={template.link}
              />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
