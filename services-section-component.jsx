import React from 'react';
import useSWR from 'swr';

// Fetcher function for SWR
const fetcher = (url) => fetch(url).then((res) => res.json());

const ServicesSection = ({
  sectionLabel = 'Services',
  heading = 'Surpassing Standards for Outstanding Success',
  apiEndpoint = '/api/services',
  maxItems = 3,
  enableApi = true,
  fallbackServices = []
}) => {
  // Use SWR for data fetching
  const { data, error, isLoading } = useSWR(
    enableApi && apiEndpoint ? apiEndpoint : null,
    fetcher,
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: false,
      shouldRetryOnError: false,
    }
  );

  // Determine which services to display
  let services = [];
  if (enableApi && data) {
    // Handle different API response structures
    if (Array.isArray(data)) {
      services = data;
    } else if (data.data && Array.isArray(data.data)) {
      services = data.data;
    } else if (data.rows && Array.isArray(data.rows)) {
      services = data.rows;
    }
  } else {
    services = fallbackServices;
  }

  // Limit to max items
  services = services.slice(0, maxItems);

  return (
    <div className="bg-white content-stretch flex flex-col items-center relative w-full" data-name="services" data-component="services-section">
      <div className="bg-white content-stretch flex flex-col items-center justify-center relative w-full max-w-[1440px]">
        <div className="bg-white content-stretch flex flex-col gap-12 items-center px-40 py-[100px] relative w-full">
          
          {/* Header Container */}
          <div className="content-stretch flex flex-col font-medium gap-1 items-center justify-center leading-[0] relative text-center w-full">
            <div className="flex flex-col font-medium justify-center relative text-[#3328bf] text-sm whitespace-nowrap">
              <p className="leading-5">{sectionLabel}</p>
            </div>
            <div className="flex flex-col font-medium justify-center min-w-full relative text-[#0d0d0d] text-5xl tracking-[-0.96px] w-[min-content]">
              <p className="leading-[60px] whitespace-pre-wrap">{heading}</p>
            </div>
          </div>

          {/* Content Container */}
          <div className="content-stretch flex gap-8 items-start relative w-full">
            {isLoading && (
              <div className="flex flex-col items-center justify-center gap-4 w-full py-16">
                <div className="w-10 h-10 border-4 border-[#f3f3f3] border-t-[#3328bf] rounded-full animate-spin"></div>
                <p className="text-[#616161] text-base">Loading services...</p>
              </div>
            )}

            {error && !isLoading && services.length === 0 && (
              <div className="flex items-center justify-center w-full py-10">
                <p className="text-[#d32f2f] text-base">Unable to load services. Please try again later.</p>
              </div>
            )}

            {!isLoading && services.length > 0 && services.map((service, index) => {
              const image = service.image || service.field_image || {};
              const title = service.title || service.field_title || '';
              const description = service.description || service.field_description || service.body || '';
              const linkUrl = service.link_url || service.field_link || service.url || '#';
              const linkText = service.link_text || service.field_link_text || 'Read More';

              return (
                <div key={index} className="content-stretch flex flex-[1_0_0] flex-col gap-3 items-start min-h-px min-w-px relative">
                  <div className="content-stretch flex flex-col gap-5 items-start relative w-full">
                    {/* Image */}
                    {(image.src || image.url) && (
                      <div className="h-[300px] relative rounded-[20px] w-full overflow-hidden">
                        <img 
                          alt={image.alt || title} 
                          className="absolute inset-0 w-full h-full object-cover rounded-[20px]" 
                          src={image.src || image.url}
                          loading="lazy"
                        />
                      </div>
                    )}
                    
                    {/* Content */}
                    <div className="content-stretch flex flex-col gap-3 items-start leading-[0] relative w-full">
                      <div className="flex flex-col font-medium justify-center relative text-[#0d0d0d] text-2xl w-full">
                        <p className="leading-8 whitespace-pre-wrap">{title}</p>
                      </div>
                      <div className="flex flex-col font-normal justify-center relative text-[#808080] text-base w-full">
                        <p className="leading-6 whitespace-pre-wrap">{description}</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Link Button */}
                  {linkUrl && linkUrl !== '#' && (
                    <a 
                      href={linkUrl}
                      className="bg-transparent content-stretch flex gap-1.5 items-center justify-center overflow-clip relative no-underline transition-opacity hover:opacity-80"
                    >
                      <p className="font-semibold leading-6 relative text-[#616161] text-base">
                        {linkText}
                      </p>
                      <div className="overflow-clip relative w-5 h-5">
                        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M7.5 15L12.5 10L7.5 5" stroke="#616161" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesSection;
