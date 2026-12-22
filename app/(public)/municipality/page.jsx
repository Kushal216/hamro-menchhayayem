import Container from '@/components/layout/Container';
import Audio from '@/components/ui/Audio';
import OurCard from '@/components/ui/OurCard';
import MarkdownViewer from '@/components/layout/MarkdownViewer';
import fetchData from '@/lib/fetchItem';
import Link from 'next/link';
import { IoArrowBackSharp } from 'react-icons/io5';
import {
  MdGridView,
  MdGroups,
  MdLocationCity,
  MdMusicNote,
} from 'react-icons/md';

const pageDescription =
  'मेन्छयायेम गाउँपालिकाको आधिकारिक प्रशासनिक परिचय, वडा संरचना, पालिका गान तथा जनप्रतिनिधिहरूको विवरण।';

const introduction = `मेन्छयायेम गाउँपालिका, कोशी प्रदेशको तेह्रथुम जिल्लामा अवस्थित उत्तर–पूर्वी गाउँपालिका हो, जसको क्षेत्रफल ७०.०९ वर्ग कि.मि. फैलिएको छ। यहाँको भू–भाग दुर्गम भए पनि अत्यन्तै मनोरम छ, जहाँ उच्च पहाडी क्षेत्र, खोला–नाला, समथल बेसी, र लालीगुराँसको घना जंगलले प्राकृतिक सौन्दर्य थपेको छ। ऐतिहासिक र धार्मिक दृष्टिले पनि मेन्छयायेम महत्वपूर्ण छ; यहाँ प्राचीन समयमा तेनाहाङ राजाको दरबार, गौखुरी धाम, र मेन्छयायेम डाँडा जस्ता स्थलहरू रहेका छन्।

स्थानीय तहको नाम स्थानीय पहिचान, सांस्कृतिक, भाषिक र जातीय सभ्यताका आधारमा राखिएको हो र मेन्छयायेमको नाम लिम्बू धर्म तथा संस्कृतिमा आधारित छ। किम्बदन्ती अनुसार, ‘मेन्छया’ र ‘येप’ शब्दको अपभ्रंशबाट ‘मेन्छयायेम’ नाम उत्पन्न भएको हो। मेन्छयायेम डाँडा तेह्रथुम, संखुवासभा र ताप्लेजुङ जिल्लाको संगम स्थलमा अवस्थित छ र यस डाँडाको धार्मिक तथा सांस्कृतिक महत्वले गाउँपालिकाको जीवनशैली, रीतिरिवाज, र धर्म–संस्कृतिमा गहिरो प्रभाव पारेको छ।`;

const wardIntroduction =
  'गाउँपालिकामा कुल ६ वटा वडाहरू रहेका छन्, जसको विवरण यस प्रकार छ:';

const wardDetails = `- **वडा १**
  - कार्यालयको स्थान: डाँडागाउँ
  - साबिकको वडा: पौठाक १, २, ३ र ४
  - क्षेत्रफल: १०.९७ वर्ग कि.मि.

- **वडा २**
  - कार्यालयको स्थान: पौठाक गा.वि.स भवन, पौठाक बजार
  - साबिकको वडा: पौठाक ५, ६, ७, ८, ९
  - क्षेत्रफल: ८.८९ वर्ग कि.मि.

- **वडा ३**
  - कार्यालयको स्थान: श्रीजुङ गा.वि.स भवन, श्रीजुङ बजार
  - साबिकको वडा: श्रीजुङ  ७, ८, ९
  - क्षेत्रफल: ६.२७ वर्ग कि.मि.

- **वडा ४**
  - कार्यालयको स्थान: श्रीजुङ बजार
  - साबिकको वडा: मोराहाङ १, २, ३, ४, ५, ६
  - क्षेत्रफल: १०.३५ वर्ग कि.मि.

- **वडा ५**
  - कार्यालयको स्थान: मोराहाङ्ग बजार
  - साबिकको वडा: श्रीजुङ १, २, ३, ७, ८
  - क्षेत्रफल: १५.७५ वर्ग कि.मि.

- **वडा ६**
  - कार्यालयको स्थान: मोराहाङ्ग बजार
  - साबिकको वडा: मोराहाङ ४, ५, ६, ९
  - क्षेत्रफल: १८.४९ वर्ग कि.मि.`;

const municipalitySummary = `मेन्छयायेम गाउँपालिकाले सांस्कृतिक विविधता, ऐतिहासिक महत्त्व र प्राकृतिक सौन्दर्यको अद्वितीय मिश्रण प्रस्तुत गर्दछ, जसले पर्यटक, अनुसन्धानकर्ता, र स्थानीय बासिन्दा सबैका लागि आकर्षणको केन्द्र बनेको छ।

**वेबसाइट:** [menchhayayemmun.gov.np](https://menchhayayemmun.gov.np)`;

function SectionHeading({ id, icon: Icon, children }) {
  return (
    <div className="flex items-center gap-2">
      <Icon aria-hidden="true" className="shrink-0 text-2xl text-brand-accent" />
      <h2 id={id} className="text-[22px] font-semibold leading-[30px] text-text-primary">
        {children}
      </h2>
    </div>
  );
}

export default async function MunicipalityPage() {
  const res = await fetchData('people');
  const people = res?.data || [];
  const representatives = [
    ...people.filter((item) => item.position === 'अध्यक्ष'),
    ...people.filter((item) => item.position !== 'अध्यक्ष'),
  ];

  return (
    <div className="min-h-full bg-app-bg">
      <Container as="main" className="flex flex-col gap-8 md:gap-10">
        <header className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <Link
              href="/"
              aria-label="पछाडि जानुहोस्"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border-subtle bg-surface text-text-primary shadow-sm transition-colors hover:text-brand-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange md:hidden"
            >
              <IoArrowBackSharp aria-hidden="true" />
            </Link>
            <h1 className="text-[28px] font-bold leading-[38px] text-text-primary">
              पालिका विवरण
            </h1>
          </div>
          <p className="max-w-prose text-sm leading-5 text-text-secondary md:text-base md:leading-[26px]">
            {pageDescription}
          </p>
        </header>

        <section
          aria-labelledby="municipality-intro-heading"
          className="flex flex-col gap-4 rounded-md bg-surface p-4 shadow-sm md:gap-6 md:p-8"
        >
          <SectionHeading id="municipality-intro-heading" icon={MdLocationCity}>
            मेन्छयायेम परिचय
          </SectionHeading>
          <MarkdownViewer content={introduction} />
        </section>

        <section
          aria-labelledby="municipality-wards-heading"
          className="flex flex-col gap-4 md:gap-6"
        >
          <SectionHeading id="municipality-wards-heading" icon={MdGridView}>
            वडा विवरण
          </SectionHeading>
          <MarkdownViewer content={wardIntroduction} />
          <MarkdownViewer content={wardDetails} listStyle="cards" />
          <MarkdownViewer content={municipalitySummary} />
        </section>

        <section
          aria-labelledby="municipality-anthem-heading"
          className="flex flex-col gap-4 md:gap-6"
        >
          <SectionHeading id="municipality-anthem-heading" icon={MdMusicNote}>
            मेन्छयायेम गान
          </SectionHeading>
          <Audio />
        </section>

        <section
          aria-labelledby="municipality-representatives-heading"
          className="flex flex-col gap-4 md:gap-6"
        >
          <SectionHeading
            id="municipality-representatives-heading"
            icon={MdGroups}
          >
            जनप्रतिनिधी
          </SectionHeading>
          {representatives.length > 0 && (
            <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {representatives.map((item, index) => (
                <OurCard
                  key={item._id || index}
                  image={item.photo}
                  name={item.name}
                  position={item.position}
                  email={item.email}
                  phone={item.phone}
                  facebook={item.facebook}
                  imgHeight={96}
                  imgWidth={96}
                  variant="profile"
                />
              ))}
            </div>
          )}
        </section>
      </Container>
    </div>
  );
}

export const revalidate = 3600;
