import { useEffect } from "react";

export function GoogleAdBanner() {
  useEffect(() => {
    const scriptUrl = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9855175356359761";

    if (!document.querySelector(`script[src="${scriptUrl}"]`)) {
      const script = document.createElement("script");
      script.async = true;
      script.src = scriptUrl;
      script.crossOrigin = "anonymous";
      document.head.appendChild(script);
    }

    const adsbygoogle = (window as Window & { adsbygoogle?: unknown[] }).adsbygoogle || [];
    (window as Window & { adsbygoogle?: unknown[] }).adsbygoogle = adsbygoogle;
    adsbygoogle.push({});
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-6">
      <div className="rounded-lg border border-border bg-surface/60 p-2">
        <ins
          className="adsbygoogle"
          style={{ display: "block" }}
          data-ad-client="ca-pub-9855175356359761"
          data-ad-slot="9104815468"
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>
    </div>
  );
}
