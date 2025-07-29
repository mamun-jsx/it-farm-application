import { assets } from "../../assets/assets";

const ReadyTOBuild = ({ title, description, subTitle }) => {
  return (
    <section
      className="relative bg-center bg-cover bg-no-repeat text-white md:py-24"
      style={{
        backgroundImage: `url(${assets?.readyToBuild})`,
      }}
    >
      {/* Black overlay */}
      <div className="absolute inset-0 bg-[#00000079]"></div>

      {/* Content */}
      <main className="relative z-10 max-w-4xl mx-auto text-center px-6 py-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>
        <p className="text-lg mb-6">{description}</p>
        <ul className="space-y-2 mb-6 flex flex-col">
          <li className="flex gap-2 items-center justify-center">
            <span> 📧 Email : </span>
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=info@zakeritsolutions.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white underline hover:text-green-800"
            >
              info@zakeritsolutions.com
            </a>
          </li>

          <li className="flex gap-2 items-center justify-center">
            <span> 🌐 Website : </span>
            <a
              href="https://www.zakeritsolutions.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white underline hover:text-green-800"
            >
              www.zakeritsolutions.com
            </a>
          </li>
          <li> 📍 Based in Bangladesh, serving clients globally</li>
        </ul>
        <p className="text-md font-medium">{subTitle}</p>
      </main>
    </section>
  );
};

export default ReadyTOBuild;
