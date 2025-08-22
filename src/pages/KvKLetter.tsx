import React, { useState } from 'react';
import { QrCodeIcon, ArrowRightIcon, CheckIcon, FileTextIcon, BuildingIcon, ChevronDownIcon, GlobeIcon } from 'lucide-react';
export function KvKLetter() {
  const today = new Date().toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  });
  // English date format
  const todayEnglish = new Date().toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
  // This would be replaced with a real QR code in production
  const QRCodePlaceholder = () => <div className="border-2 border-gray-300 w-32 h-32 flex items-center justify-center bg-white">
      <QrCodeIcon className="h-24 w-24 text-gray-800" />
    </div>;
  const [showEnglishVersion, setShowEnglishVersion] = useState(false);
  return <div className="min-h-screen bg-gray-100 py-8 px-4">
      {/* Language Toggle Button */}
      <div className="max-w-[21cm] mx-auto mb-4 flex justify-end">
        <button onClick={() => setShowEnglishVersion(!showEnglishVersion)} className="flex items-center gap-2 bg-white px-4 py-2 rounded-md shadow-sm border border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors">
          <GlobeIcon className="h-4 w-4" />
          <span>{showEnglishVersion ? 'Nederlands' : 'English'}</span>
          <ChevronDownIcon className="h-4 w-4" />
        </button>
      </div>
      {/* Dutch Version */}
      {!showEnglishVersion && <div className="max-w-[21cm] mx-auto bg-white shadow-md">
          {/* A4 Letter Container */}
          <div className="p-8 min-h-[29.7cm] flex flex-col border border-gray-200">
            {/* Header */}
            <div className="flex justify-between items-start mb-16">
              <div>
                <div className="flex items-center">
                  <BuildingIcon className="h-10 w-10 text-[#336666]" />
                  <span className="text-3xl font-bold text-[#336666] ml-2">
                    House of Companies
                  </span>
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  Sint Jacobsstraat 300
                  <br />
                  Postbus 48
                  <br />
                  3500 AA Utrecht
                  <br />
                  088-5851585
                </p>
              </div>
              <div className="text-sm text-gray-600 text-right">
                <p>HOC.nl/contact</p>
                <p>IBAN: NL31DEUT0319810577</p>
                <p>BIC: DEUTNL2N</p>
                <p>KvK-nr: 59581883</p>
              </div>
            </div>
            {/* Recipient Address */}
            <div className="mb-12">
              <p className="font-medium">
                [Company Name] B.V.
                <br />
                c/o Regus Business Center
                <br />
                [Street Address]
                <br />
                [Postal Code] [City]
              </p>
            </div>
            {/* Subject Line */}
            <div className="mb-8">
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="font-bold">Onderwerp:</p>
                  <p className="font-bold">KVK-nummer:</p>
                  <p className="font-bold">Datum:</p>
                </div>
                <div className="col-span-2">
                  <p>Activering digitale toegang</p>
                  <p>[KVK Number]</p>
                  <p>{today}</p>
                </div>
              </div>
            </div>
            {/* Letter Content */}
            <div className="space-y-4 mb-8">
              <p>Geachte heer/mevrouw,</p>
              <p>
                Uit onze gegevens blijkt dat uw onderneming staat ingeschreven
                in het Handelsregister met KvK-nummer [KVK Number]. Als
                ondernemer met een Nederlandse vennootschap heeft u bepaalde
                wettelijke verplichtingen waaraan u moet voldoen.
              </p>
              <p className="font-bold">
                Belangrijk om te weten over uw Nederlandse vennootschap
              </p>
              <p>
                House of Companies biedt u nu een efficiënte oplossing voor het
                beheer van uw Nederlandse onderneming. Via ons digitale platform
                kunt u eenvoudig voldoen aan alle wettelijke verplichtingen.
              </p>
              <div className="bg-gray-50 border border-gray-200 p-4 rounded-md">
                <p className="font-bold mb-2">
                  Activeer vandaag nog uw House of Companies account om:
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <CheckIcon className="h-5 w-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                    <span>
                      Uw BTW-compliance verplichtingen eenvoudig te beheren
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckIcon className="h-5 w-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                    <span>
                      Uw VPB (vennootschapsbelasting) compliance te regelen
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckIcon className="h-5 w-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                    <span>
                      Uw corporate structuur bij te werken wanneer nodig
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckIcon className="h-5 w-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                    <span>
                      Nederlandse fiscale identificatienummers aan te vragen
                    </span>
                  </li>
                </ul>
              </div>
              <p>
                Uw registratie in het Handelsregister vereist dat u voldoet aan
                verschillende wettelijke verplichtingen. Het niet naleven
                hiervan kan leiden tot boetes en andere sancties van de
                Belastingdienst.
              </p>
              <p className="font-bold">Hoe activeert u uw digitale toegang?</p>
              <div className="flex items-center space-x-6 my-6">
                <QRCodePlaceholder />
                <div>
                  <p className="font-medium mb-2">
                    Scan de QR-code met uw smartphone of tablet
                  </p>
                  <p className="text-sm text-gray-600 mb-4">
                    Of ga naar:{' '}
                    <span className="text-blue-600">
                      www.houseofcompanies.nl/activate
                    </span>{' '}
                    en voer uw KvK-nummer in
                  </p>
                  <button className="flex items-center bg-[#EA3A70] text-white px-4 py-2 rounded-md">
                    Activeer nu <ArrowRightIcon className="ml-2 h-4 w-4" />
                  </button>
                </div>
              </div>
              <p>
                Na activatie krijgt u direct toegang tot ons platform waar u
                eenvoudig uw Nederlandse vennootschap kunt beheren. Onze
                specialisten staan klaar om u te ondersteunen bij alle
                compliance-vraagstukken.
              </p>
              <p>
                Heeft u vragen? Neem dan gerust contact met ons op via
                info@houseofcompanies.nl of bel naar 088-5851585.
              </p>
              <p className="mt-8">
                Met vriendelijke groet,
                <br />
                <br />
                House of Companies B.V.
                <br />
                <br />
                <br />
                Dennis Vermeulen
                <br />
                Directeur
              </p>
            </div>
            {/* Footer */}
            <div className="mt-auto pt-4 border-t border-gray-200 text-xs text-gray-500">
              <p>
                House of Companies B.V. | KvK: 59581883 | BTW: NL853607718B01 |
                www.houseofcompanies.nl
              </p>
              <p>
                Dit bericht is geen officiële communicatie van de Kamer van
                Koophandel. House of Companies is een onafhankelijke
                dienstverlener.
              </p>
            </div>
          </div>
        </div>}
      {/* English Version */}
      {showEnglishVersion && <div className="max-w-[21cm] mx-auto bg-white shadow-md">
          {/* A4 Letter Container */}
          <div className="p-8 min-h-[29.7cm] flex flex-col border border-gray-200">
            {/* Header */}
            <div className="flex justify-between items-start mb-16">
              <div>
                <div className="flex items-center">
                  <BuildingIcon className="h-10 w-10 text-[#336666]" />
                  <span className="text-3xl font-bold text-[#336666] ml-2">
                    House of Companies
                  </span>
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  Sint Jacobsstraat 300
                  <br />
                  P.O. Box 48
                  <br />
                  3500 AA Utrecht
                  <br />
                  +31 88-5851585
                </p>
              </div>
              <div className="text-sm text-gray-600 text-right">
                <p>HOC.nl/contact</p>
                <p>IBAN: NL31DEUT0319810577</p>
                <p>BIC: DEUTNL2N</p>
                <p>Chamber of Commerce: 59581883</p>
              </div>
            </div>
            {/* Recipient Address */}
            <div className="mb-12">
              <p className="font-medium">
                [Company Name] B.V.
                <br />
                c/o Regus Business Center
                <br />
                [Street Address]
                <br />
                [Postal Code] [City]
              </p>
            </div>
            {/* Subject Line */}
            <div className="mb-8">
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="font-bold">Subject:</p>
                  <p className="font-bold">Chamber of Commerce No.:</p>
                  <p className="font-bold">Date:</p>
                </div>
                <div className="col-span-2">
                  <p>Activation of digital access</p>
                  <p>[KVK Number]</p>
                  <p>{todayEnglish}</p>
                </div>
              </div>
            </div>
            {/* Letter Content */}
            <div className="space-y-4 mb-8">
              <p>Dear Sir/Madam,</p>
              <p>
                Our records show that your company is registered in the Dutch
                Commercial Register with Chamber of Commerce number [KVK
                Number]. As an entrepreneur with a Dutch entity, you have
                certain legal obligations that you must comply with.
              </p>
              <p className="font-bold">
                Important information about your Dutch entity
              </p>
              <p>
                House of Companies now offers you an efficient solution for
                managing your Dutch business. Through our digital platform, you
                can easily comply with all legal requirements.
              </p>
              <div className="bg-gray-50 border border-gray-200 p-4 rounded-md">
                <p className="font-bold mb-2">
                  Activate your House of Companies account today to:
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <CheckIcon className="h-5 w-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                    <span>Easily manage your VAT compliance obligations</span>
                  </li>
                  <li className="flex items-start">
                    <CheckIcon className="h-5 w-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                    <span>
                      Handle your Corporate Income Tax (VPB) compliance
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckIcon className="h-5 w-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                    <span>Update your corporate structure when necessary</span>
                  </li>
                  <li className="flex items-start">
                    <CheckIcon className="h-5 w-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                    <span>Apply for Dutch tax identification numbers</span>
                  </li>
                </ul>
              </div>
              <p>
                Your registration in the Commercial Register requires that you
                comply with various legal obligations. Failure to comply may
                result in fines and other sanctions from the Dutch Tax
                Authority.
              </p>
              <p className="font-bold">How to activate your digital access?</p>
              <div className="flex items-center space-x-6 my-6">
                <QRCodePlaceholder />
                <div>
                  <p className="font-medium mb-2">
                    Scan the QR code with your smartphone or tablet
                  </p>
                  <p className="text-sm text-gray-600 mb-4">
                    Or go to:{' '}
                    <span className="text-blue-600">
                      www.houseofcompanies.nl/activate
                    </span>{' '}
                    and enter your Chamber of Commerce number
                  </p>
                  <button className="flex items-center bg-[#EA3A70] text-white px-4 py-2 rounded-md">
                    Activate now <ArrowRightIcon className="ml-2 h-4 w-4" />
                  </button>
                </div>
              </div>
              <p>
                After activation, you will immediately gain access to our
                platform where you can easily manage your Dutch entity. Our
                specialists are ready to support you with all compliance issues.
              </p>
              <p>
                Do you have any questions? Please feel free to contact us at
                info@houseofcompanies.nl or call +31 88-5851585.
              </p>
              <p className="mt-8">
                Yours sincerely,
                <br />
                <br />
                House of Companies B.V.
                <br />
                <br />
                <br />
                Dennis Vermeulen
                <br />
                Director
              </p>
            </div>
            {/* Footer */}
            <div className="mt-auto pt-4 border-t border-gray-200 text-xs text-gray-500">
              <p>
                House of Companies B.V. | Chamber of Commerce: 59581883 | VAT:
                NL853607718B01 | www.houseofcompanies.nl
              </p>
              <p>
                This message is not an official communication from the Dutch
                Chamber of Commerce. House of Companies is an independent
                service provider.
              </p>
            </div>
          </div>
        </div>}
    </div>;
}