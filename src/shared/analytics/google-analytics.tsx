import Script from "next/script";

const GA_MEASUREMENT_ID = "G-D3BCSWWLRJ";
const PRODUCTION_HOSTS = ["www.mid-group.design", "mid-group.design"];

/** 本番ドメインで開いたときだけ計測する。ローカルとプレビューは数えない */
export function GoogleAnalytics() {
  return (
    <Script id="google-analytics" strategy="afterInteractive">
      {`if (${JSON.stringify(PRODUCTION_HOSTS)}.indexOf(location.hostname) !== -1) {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function(){dataLayer.push(arguments);};
  gtag('js', new Date());
  gtag('config', '${GA_MEASUREMENT_ID}');
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}';
  document.head.appendChild(s);
}`}
    </Script>
  );
}
