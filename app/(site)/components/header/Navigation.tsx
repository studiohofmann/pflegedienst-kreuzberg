import { sanityFetch } from "@/sanity/lib/live";
import { NAVIGATION_QUERY } from "@/sanity/lib/queries";
import NavigationClient from "./NavigationClient";

export default async function Navigation() {
  const { data: navItems } = await sanityFetch({ query: NAVIGATION_QUERY });

  return <NavigationClient items={navItems} />;
}
