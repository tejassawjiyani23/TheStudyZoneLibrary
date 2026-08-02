import { useEffect } from "react";

const SCRIPT_URL = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9855175356359761";

export function GoogleAdBanner() {
  useEffect(() => {
    if (!document.querySelector(`script[src="${SCRIPT_URL}"]`)) {
      const script = document.createElement("script");
      script.async = true;
      script.src = SCRIPT_URL;
      script.crossOrigin = "anonymous";
      document.head.appendChild(script);
    }

    const win = window as Window & { adsbygoogle?: Array<Record<string, unknown>> };
    const adsbygoogle = win.adsbygoogle || [];
    win.adsbygoogle = adsbygoogle;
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
