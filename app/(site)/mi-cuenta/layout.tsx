import AccountSidebar from "@/components/AccountSidebar";
import { cookies, headers } from "next/headers";
import { getDictionary } from "@/lib/dictionary";
import { DictionaryProvider } from "@/components/DictionaryProvider";

export default async function AccountLayout({ children }: { children: React.ReactNode }) {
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
    <DictionaryProvider dictionary={dict}>
      <div className="flex min-h-screen bg-surface-container-low text-on-surface">
        <AccountSidebar />
        <main className="flex-1 p-8 md:p-12 overflow-x-hidden">
          {children}
        </main>
      </div>
    </DictionaryProvider>
  );
}
