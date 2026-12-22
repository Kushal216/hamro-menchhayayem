import Container from "@/components/layout/Container";
import MarkdownViewer from "@/components/layout/MarkdownViewer";
import OurCard from "@/components/ui/OurCard";
import fetchData from "@/lib/fetchItem";
import { FaCode, FaInfoCircle } from "react-icons/fa";

export default async function AboutPage() {
  const { data: about } = await fetchData('site-content/about', {
    revalidate: false,
  });

  return (
    <Container>
      <div className="mx-auto flex flex-col gap-12">
        <header className="flex flex-col gap-1">
          <h1 className="text-[28px] font-bold leading-9.5 text-text-primary">
            हाम्रो बारेमा
          </h1>
          <p className="text-base leading-6.5 text-text-secondary">
            {about.subtitle}
          </p>
        </header>

        <section
          aria-labelledby="about-intro-heading"
          className="flex flex-col gap-4 rounded-md bg-surface p-6 shadow-sm lg:p-8"
        >
          <div className="flex items-center gap-2">
            <FaInfoCircle
              aria-hidden="true"
              className="text-[22px] text-brand-accent"
            />
            <h2
              id="about-intro-heading"
              className="text-[22px] font-semibold leading-7.5 text-text-primary"
            >
              परिचय
            </h2>
          </div>
          <MarkdownViewer content={about.introduction} />
        </section>

        <section
          aria-labelledby="creators-heading"
          className="flex flex-col gap-4"
        >
          <div className="flex items-center gap-2">
            <FaCode
              aria-hidden="true"
              className="text-[22px] text-brand-accent"
            />
            <h2
              id="creators-heading"
              className="text-[22px] font-semibold leading-7.5 text-text-primary"
            >
              निर्माता
            </h2>
          </div>
          <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
            {about.creators.map((item) => (
              <OurCard
                key={item.email || item.name}
                image={item.image}
                name={item.name}
                position={item.position}
                website={item.website}
                email={item.email}
                phone={item.phone}
                linkedin={item.linkedin}
                instagram={item.instagram}
                imgHeight={96}
                imgWidth={96}
                variant="creator"
              />
            ))}
          </div>
        </section>
      </div>
    </Container>
  );
}
