const SeoTwoSection = () => {
  return (
    <section className="w-full px-4 py-10 bg-gray-100 my-10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-8 md:gap-16">
        {/* On-Page SEO */}
        <div className="flex-1 bg-white shadow-md rounded-2xl p-6">
          <h2 className="text-2xl font-bold text-green-800 mb-4">
            🔹 On-Page SEO
          </h2>
          <p className="text-gray-700 mb-4">
            We optimize every element of your website for search engines and
            users, including:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-600">
            <li>Meta titles and descriptions</li>
            <li>Header tags (H1–H6)</li>
            <li>URL structure</li>
            <li>Keyword placement</li>
            <li>Image ALT texts</li>
            <li>Internal linking strategy</li>
          </ul>
        </div>

        {/* Technical SEO */}
        <div className="flex-1 bg-white shadow-md rounded-2xl p-6">
          <h2 className="text-2xl font-bold text-green-800 mb-4">
            🔹 Technical SEO
          </h2>
          <p className="text-gray-700 mb-4">
            Search engines love clean code. We make sure your site is:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-600">
            <li>Fast-loading (Core Web Vitals)</li>
            <li>Mobile-friendly and responsive</li>
            <li>Indexed properly</li>
            <li>Free from crawl errors, broken links, or redirect issues</li>
            <li>SSL-secured and structured with schema markup</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default SeoTwoSection;
