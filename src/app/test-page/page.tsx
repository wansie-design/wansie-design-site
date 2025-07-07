import { notFound } from "next/navigation";

import { getCategories } from "@/api-client/category";
import { getKeywords } from "@/api-client/keyword";
import { Container } from "@/shared/design-system/container";

export default async function Page() {
  const categoriesResponse = await getCategories();
  if (!categoriesResponse) notFound();

  const keywordsResponse = await getKeywords();
  if (!keywordsResponse) notFound();

  return (
    <Container className="space-y-5 py-10">
      <section>
        <h1 className="mb-8 text-3xl">getCategories</h1>
        <pre className="bg-gray-light p-8 text-xs">
          {JSON.stringify(categoriesResponse, null, 2)}
        </pre>
      </section>

      <section>
        <h1 className="mb-8 text-3xl">getKeywords</h1>
        <pre className="bg-gray-light p-8 text-xs">
          {JSON.stringify(keywordsResponse, null, 2)}
        </pre>
      </section>
    </Container>
  );
}
