import { handleError } from "./_common";

/**
 * HubSpotのフォームをREST API経由で送信する。
 *
 * @see https://developers.hubspot.jp/docs/reference/api/marketing/forms/v3-legacy#submit-data-to-a-form-unauthenticated
 *
 * @param values HubSpotのフォーム項目と値を指定したオブジェクト
 */
export async function submitForm(
  values: Record<string, string>,
): Promise<{ ok: boolean }> {
  const url = `https://api.hsforms.com/submissions/v3/integration/submit/${process.env.HUBSPOT_PORTAL_ID}/${process.env.HUBSPOT_FORM_ID}`;

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fields: Object.entries(values).map(([key, value]) => ({
          objectTypeId: "0-1",
          name: key,
          value: value,
        })),
      }),
    });

    // HubSpot が受け付けなかったときは、4xx・5xx で返る。成功と表示しない
    if (!response.ok) {
      handleError(await response.text());
      return { ok: false };
    }

    return { ok: true };
  } catch (error) {
    handleError(error);
    return { ok: false };
  }
}
