import { ChevronLeft, Clock, MapPin, Phone } from 'lucide-react';

export default function FromSidebar() {
  return (
    <div className="text-white">
      <div className="flex items-start mb-6">
        <div className="bg-white text-[#04622E] rounded-full p-2 mr-3">
          <ChevronLeft strokeWidth={3} />
        </div>
        <div>
          {" "}
          <h2 className="text-4xl font-black">
            Ready to Dominate Your Market?
          </h2>
          <p className="mt-3">
            Jumpstart your digital marketing success in 3 easy steps:
          </p>
        </div>
      </div>

      <div className="space-y-8">
        <div className="flex items-start">
          <div className="bg-white text-[#04622E] rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 flex-shrink-0">
            1
          </div>
          <div>
            <h3 className="text-xl font-bold mb-2">Contact Us</h3>
            <p className="text-green-100 text-sm">
              Fill out our brief contact form, and we'll be in touch with you
              soon to learn more about your business.
            </p>
          </div>
        </div>

        <div className="flex items-start">
          <div className="bg-white text-[#04622E] rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 flex-shrink-0">
            2
          </div>
          <div>
            <h3 className="text-xl font-bold mb-2">
              Launch Targeted Campaigns
            </h3>
            <p className="text-green-100 text-sm">
              Our digital marketing experts will work closely with you to
              implement data-driven strategies that drive business growth.
            </p>
          </div>
        </div>

        <div className="flex items-start">
          <div className="bg-white text-[#04622E] rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 flex-shrink-0">
            3
          </div>
          <div>
            <h3 className="text-xl font-bold mb-2">Achieve Lasting Growth</h3>
            <p className="text-green-100 text-sm">
              Solidify your digital presence, expand your brand reach and see
              outstanding results month-over-month.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-12 grid grid-cols-2 gap-8 text-sm">
        <div>
          <h4 className="font-bold mb-2">Headquarters:</h4>
          <div className="flex items-start text-green-100">
            <MapPin className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
            <div>
              <p>Merull 12/4</p>
              <p>Badda Dhaka-1212</p>
              <p className='mt-2'>

                <a href='tel:+8801540122046'>(+880) 1540122046</a>
              </p>
            </div>
          </div>
        </div>

        <div>
          <h4 className="font-bold mb-2">Office Hours:</h4>
          <div className="flex items-start text-green-100">
            <Clock className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
            <p>Mon-Fri, 8:30am – 5:30pm CT</p>
          </div>

          <h4 className="font-bold mb-2 mt-4">Main Phone:</h4>
          <div className="flex items-start text-green-100">
            <Phone className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
            <a href='tel:+8801540122046'>(+880) 1540122046</a>
          </div>
        </div>
      </div>
    </div>
  );
}
