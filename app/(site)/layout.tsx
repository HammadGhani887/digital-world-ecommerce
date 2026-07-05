import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getDictionary } from "@/lib/dictionary";
import { DictionaryProvider } from "@/components/DictionaryProvider";
import { cookies, headers } from "next/headers";

export default async function SiteLayout({ 
  children,
}: { 
  children: React.ReactNode,
}) {
  const cookieStore = await cookies();
  const langCookie = cookieStore.get('NEXT_LOCALE')?.value;
  const headersList = await headers();
  const acceptLanguage = headersList.get('accept-language');
  let lang: 'en' | 'es' = 'es';
  if (langCookie === 'en' || langCookie === 'es') {
    lang = langCookie;
  } else if (acceptLanguage && acceptLanguage.toLowerCase().startsWith('en')) {
    lang = 'en';
  }

  const dict = await getDictionary(lang);

  return (
    <div className="min-h-screen flex flex-col">
      <DictionaryProvider dictionary={dict}>
        <Header dict={dict} lang={lang} />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </DictionaryProvider>
    </div>
  );
}
