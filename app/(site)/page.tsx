import { getDictionary } from "@/lib/dictionary";
import { cookies, headers } from "next/headers";
import HomePageContent from "@/components/home/HomePageContent";

export default async function Homepage() {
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
    <HomePageContent dict={dict} />
  );
}
