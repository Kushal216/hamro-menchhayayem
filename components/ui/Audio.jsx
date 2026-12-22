"use client";
import { FaMusic } from "react-icons/fa";

function Audio() {
  const song = `श्रीझुङ, पौठाक, मोराहाङ धर्ती गौरवशाली
गाउँपालिका मेन्छयायेमबासी हामी हौं नेपाली
बहुजाती, भाषा, धर्म संस्कृती हाम्रो पहिचान
गौखुरी धाम, इपुङ झरना सम्पदा छन् महान
मेन्छयायेम डाँडा, मुराहाङ ओडार ऐतिहासिक
ताङमाया, खोरुङ्गा, सपुवा खोला बगेका सलल
गुराँस फुल्ने सुन्दर लेक प्रकृतिको यो अमुल्य देन
युगौं युग अटलभूमी जय जय जय मेन्छयायेम`;
  const writer = "- विष्णु कुमार खापुङ्ग";

  return (
    <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-12">
      <section className="order-2 flex h-full flex-col gap-4 rounded-md bg-surface p-4 shadow-sm md:p-6 lg:order-1 lg:col-span-7">
        <h3 className="text-lg font-semibold leading-[26px] text-brand-accent">
          गानका शब्दहरू
        </h3>
        <p className="whitespace-pre-line text-base leading-[26px] text-text-secondary">
          {song}
        </p>
        <p className="text-right font-semibold text-brand-accent">{writer}</p>
      </section>

      <section className="order-1 flex h-full flex-col gap-4 rounded-md bg-surface p-4 shadow-sm md:p-6 lg:order-2 lg:col-span-5">
        <div className="hidden aspect-video w-full flex-col items-center justify-center gap-3 overflow-hidden rounded-md bg-brand-teal p-4 text-center text-white lg:flex">
          <span className="flex size-14 items-center justify-center rounded-full bg-surface/20">
            <FaMusic aria-hidden="true" className="text-2xl" />
          </span>
          <h3 className="text-lg font-semibold leading-[26px]">
            मेन्छयायेम गाउँपालिका गान
          </h3>
        </div>
        <audio
          controls
          aria-label="मेन्छयायेम गाउँपालिका गान"
          className="w-full"
        >
          <source src="/audio/menchhayayem.mp3" type="audio/mpeg" />
          Your browser does not support the audio element.
        </audio>
      </section>
    </div>
  );
}

export default Audio;
