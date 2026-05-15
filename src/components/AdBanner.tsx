import React, { useEffect } from 'react';

interface AdBannerProps {
  dataAdClient?: string;
  dataAdSlot?: string;
  dataAdFormat?: string;
  className?: string;
}

export function AdBanner({ 
  dataAdClient = "ca-pub-7717242133259434", 
  dataAdSlot = "XXXXXXXXXX", 
  dataAdFormat = "auto",
  className = ""
}: AdBannerProps) {
  useEffect(() => {
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const adsbygoogle = (window as any).adsbygoogle || [];
      adsbygoogle.push({});
    } catch (e) {
      console.error("AdSense error:", e);
    }
  }, []);

  return (
    <div className={`w-full bg-gray-50 border border-dashed border-gray-300 rounded-lg flex items-center justify-center p-4 min-h-[100px] ${className}`}>
      {/* 
        To jest rzeczywisty kod reklamy AdSense. 
        Gdy dodasz swój identyfikator klienta (data-ad-client), zaczną się tutaj wyświetlać reklamy.
      */}
      <ins 
        className="adsbygoogle w-full text-center block"
        style={{ display: 'block' }}
        data-ad-client={dataAdClient}
        data-ad-slot={dataAdSlot}
        data-ad-format={dataAdFormat}
        data-full-width-responsive="true"
      />
      {/* Ten tekst jest tylko dla Ciebie, abyś widział gdzie są reklamy. Gdy podepniesz AdSense, reklama go przykryje. */}
      <span className="absolute text-gray-400 text-sm pointer-events-none">Miejsce na Twoją Reklamę (AdSense)</span>
    </div>
  );
}
