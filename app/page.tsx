/* Server component — fetches live menu data from the SheetNinja API
   and passes it down to the interactive client shell.
   No 'use client' here means Next.js runs this on the server,
   so the API call happens at request time (with 60s revalidation). */

import { fetchMenuItems } from './lib/api';
import MenuShell          from './components/MenuShell';

export default async function Home() {
  const items = await fetchMenuItems();
  return <MenuShell items={items} />;
}
