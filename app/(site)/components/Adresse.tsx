import { sanityFetch } from "@/sanity/lib/live";
import { ADRESSE_QUERY } from "@/sanity/lib/queries";
import { PortableText } from "@portabletext/react";

export default async function Adresse() {
  const { data: adresse } = await sanityFetch({ query: ADRESSE_QUERY });

  return (
    <>
      {adresse ? (
        <>{adresse.text && <PortableText value={adresse.text} />}</>
      ) : (
        <div>Keine Adresse gefunden.</div>
      )}
    </>
  );
}
