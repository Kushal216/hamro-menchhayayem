import Container from "@/components/layout/Container";
import MarkdownViewer from "@/components/layout/MarkdownViewer";
import OurCard from "@/components/ui/OurCard";
import data from "@/app/Data/OurTeam";
import { FaCode, FaInfoCircle } from "react-icons/fa";

export default function AboutPage() {
  const content = `डिजिटल प्रविधिले संसारलाई नजिक ल्याइरहेको वर्तमान समयमा, स्थानीय तहको पहिचान, सम्भावना र वास्तविक कथालाई विश्वसमक्ष प्रस्तुत गर्नु समयको आवश्यकता बनेको छ। यही आवश्यकतालाई आत्मसात गर्दै, हामी दुई जना स्नातक तहमा अध्ययनरत विद्यार्थीको संयुक्त पहलमा **मेन्छ्यायेम गाउँपालिका**लाई डिजिटल माध्यममार्फत चिनाउने उद्देश्यसहित यो वेबसाइट निर्माण गरिएको हो।

यस पहलको सुरुवात कुनै औपचारिक योजनाबाट होइन, एउटा सानो अनुभवबाट भयो। विदेशमा रहेका साथीलाई आफ्नो गाउँको सौन्दर्य देखाउन फोटो र जानकारी खोज्दा, मेन्छ्यायेम गाउँपालिकासम्बन्धी व्यवस्थित, विश्वसनीय र एकीकृत जानकारी एकै स्थानमा उपलब्ध नभएको महसुस गरियो। यही अभावले हामीलाई सोच्न प्रेरित गर्‍यो किन आफ्नै जन्मभूमिको कथा हामीले नै डिजिटल रूपमा नलेख्ने?

यस वेबसाइटको प्रमुख उद्देश्य **मेन्छ्यायेम गाउँपालिकाको पर्यटन क्षेत्र, साहित्यिक तथा सांस्कृतिक सम्पदा, शैक्षिक संस्था, भौगोलिक परिचय तथा अन्य आवश्यक तथ्याङ्कहरूलाई एउटै डिजिटल प्लेटफर्ममा समेट्नु** हो। यसमार्फत स्थानीय सूचना व्यवस्थापनलाई सहज बनाउनुका साथै, गाउँपालिकाको पहिचानलाई राष्ट्रिय र अन्तर्राष्ट्रिय स्तरमा प्रवर्द्धन गर्ने लक्ष्य लिइएको छ।

सीमित स्रोत, समय र विद्यार्थी जीवनकै बीचमा भए पनि, आफ्नो जन्मभूमिप्रति उत्तरदायित्व वहन गर्दै केही योगदान दिन पाउनु हाम्रो लागि गर्वको विषय हो। हामी विश्वास गर्छौँ जब कुनै स्थानलाई त्यसका आफ्नै युवाले चिनाउँछन्, तब मात्र त्यसको वास्तविक आत्मा संसारसम्म पुग्छ।

मेन्छ्यायेम गाउँपालिकालाई विश्व नक्सामा अझ स्पष्ट रूपमा उजागर गर्ने यो सानो तर इमानदार प्रयासमार्फत, हामी आफ्नो ठाउँको कथा विश्वसँग जोड्ने यात्रामा अघि बढिरहेका छौँ।`;

  return (
    <Container>
      <div className="mx-auto flex flex-col gap-12">
        <header className="flex flex-col gap-1">
          <h1 className="text-[28px] font-bold leading-[38px] text-text-primary">
            हाम्रो बारेमा
          </h1>
          <p className="text-base leading-[26px] text-text-secondary">
            हाम्रो मेन्छयायेम डिजिटल पोर्टलको उद्देश्य, दृष्टिकोण र सिर्जनात्मक
            टिमको परिचय।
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
              className="text-[22px] font-semibold leading-[30px] text-text-primary"
            >
              परिचय
            </h2>
          </div>
          <MarkdownViewer content={content} />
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
              className="text-[22px] font-semibold leading-[30px] text-text-primary"
            >
              निर्माता
            </h2>
          </div>
          <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
            {data.map((item) => (
              <OurCard
                key={item.email}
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
