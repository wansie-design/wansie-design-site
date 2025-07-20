import { notFound } from "next/navigation";

import { getCategories } from "@/api-client/endpoints/category";
import { getKeywords } from "@/api-client/endpoints/keyword";
import { getWork, getWorks } from "@/api-client/endpoints/work";
import { Container } from "@/shared/design-system/container";

export default async function Page() {
  const categoriesResponse = await getCategories();
  if (!categoriesResponse) notFound();

  const keywordsResponse = await getKeywords();
  if (!keywordsResponse) notFound();

  const worksResponse = await getWorks();
  if (!worksResponse) notFound();

  const testWorkResponse = await getWork("test-data");
  if (!testWorkResponse) notFound();

  return (
    <Container className="space-y-5 py-10">
      <details>
        <summary className="cursor-pointer font-bold hover:bg-blue-100">
          categories
        </summary>
        <pre className="bg-gray-light max-h-[400px] overflow-auto p-8 text-xs">
          {JSON.stringify(categoriesResponse, null, 2)}
        </pre>
      </details>

      <details>
        <summary className="cursor-pointer font-bold hover:bg-blue-100">
          keywords
        </summary>
        <pre className="bg-gray-light max-h-[400px] overflow-auto p-8 text-xs">
          {JSON.stringify(keywordsResponse, null, 2)}
        </pre>
      </details>

      <details>
        <summary className="cursor-pointer font-bold hover:bg-blue-100">
          works
        </summary>
        <pre className="bg-gray-light max-h-[400px] overflow-auto p-8 text-xs">
          {JSON.stringify(worksResponse, null, 2)}
        </pre>
      </details>

      <details>
        <summary className="cursor-pointer font-bold hover:bg-blue-100">
          test work
        </summary>
        <pre className="bg-gray-light max-h-[400px] overflow-auto p-8 text-xs">
          {JSON.stringify(testWorkResponse, null, 2)}
        </pre>
      </details>
    </Container>
  );
}
