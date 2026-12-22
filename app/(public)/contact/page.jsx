import Container from '@/components/layout/Container';
import fetchData from '@/lib/fetchItem';

function renderTable(title, data) {
  return (
    <section key={title} className="overflow-hidden rounded-md bg-surface shadow-sm">
      <h2 className="bg-brand-teal px-4 py-3 text-center text-lg font-semibold leading-6.5 text-white sm:px-6">
        {title}
      </h2>
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse text-left text-sm sm:text-base">
          <thead className="bg-brand-teal-tint text-text-primary">
            <tr>
              <th scope="col" className="whitespace-nowrap px-4 py-3 font-semibold sm:px-6">
                नाम
              </th>
              <th scope="col" className="whitespace-nowrap px-4 py-3 font-semibold sm:px-6">
                सम्पर्क व्यक्ति
              </th>
              <th scope="col" className="whitespace-nowrap px-4 py-3 font-semibold sm:px-6">
                सम्पर्क नम्बर
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle">
            {data.map((item, index) => (
              <tr
                key={`${item.institute}-${index}`}
                className="transition-colors hover:bg-app-bg"
              >
                <td className="px-4 py-3 leading-6.5 text-text-secondary sm:px-6">
                  {item.institute}
                </td>
                <td className="px-4 py-3 leading-6.5 text-text-secondary sm:px-6">
                  {item.contactPerson}
                </td>
                <td className="whitespace-nowrap px-4 py-3 leading-6.5 sm:px-6">
                  {item.contactNo ? (
                    <a
                      href={`tel:+977${item.contactNo.replace(/-/g, '').replace(/^0/, '')}`}
                      aria-label={`${item.contactNo} मा फोन गर्नुहोस्`}
                      className="font-medium text-brand-accent underline-offset-2 hover:underline hover:text-brand-teal-hover"
                    >
                      {item.contactNo}
                    </a>
                  ) : (
                    <span className="text-text-muted">उपलब्ध छैन</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default async function ContactsPage() {
  const { data: contacts } = await fetchData('site-content/contacts', {
    revalidate: false,
  });

  return (
    <Container>
      <div className="space-y-8">
        <h1 className="text-[28px] font-bold leading-9.5 text-text-primary">
          सम्पर्क विवरण
        </h1>
        <div className="space-y-8">
          {contacts.groups.map((group) => renderTable(group.title, group.entries))}
        </div>
      </div>
    </Container>
  );
}
