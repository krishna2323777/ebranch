import React, { useState } from 'react';
import { QrCodeIcon, ArrowRightIcon, CheckIcon, FileTextIcon, BuildingIcon, ChevronDownIcon, GlobeIcon, BarcodeIcon } from 'lucide-react';
export function OfficialKvKLetter() {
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
  const QRCodePlaceholder = () => <div className="border-2 border-gray-300 w-24 h-24 flex items-center justify-center bg-white">
      <QrCodeIcon className="h-16 w-16 text-gray-800" />
    </div>;
  const [showEnglishVersion, setShowEnglishVersion] = useState(false);
  // Barcode placeholder
  const BarcodePlaceholder = () => <div className="flex items-center space-x-2 my-2">
      <BarcodeIcon className="h-6 w-32 text-gray-800" />
      <span className="text-xs text-gray-600">
        KVK-REF: 2024-05-NL-
        {Math.floor(Math.random() * 10000).toString().padStart(4, '0')}
      </span>
    </div>;
  return <div className="bg-gray-100 py-4 px-4 print:p-0 print:bg-white">
      {/* Language Toggle Button - hidden when printing */}
      <div className="max-w-[210mm] mx-auto mb-4 flex justify-end print:hidden">
        <button onClick={() => setShowEnglishVersion(!showEnglishVersion)} className="flex items-center gap-2 bg-white px-4 py-2 rounded-md shadow-sm border border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors">
          <GlobeIcon className="h-4 w-4" />
          <span>{showEnglishVersion ? 'Nederlands' : 'English'}</span>
          <ChevronDownIcon className="h-4 w-4" />
        </button>
      </div>
      {/* Dutch Version */}
      {!showEnglishVersion && <div className="max-w-[210mm] mx-auto bg-white shadow-md print:shadow-none">
          {/* A4 Letter Container */}
          <div className="p-6 w-[210mm] h-[297mm] flex flex-col border border-gray-200 print:border-0" style={{
        pageBreakInside: 'avoid'
      }}>
            {/* Header with Blue Bar */}
            <div className="border-b-4 border-[#00387b] pb-2 mb-4">
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center">
                    <div className="bg-[#00387b] p-1.5 rounded mr-2">
                      <BuildingIcon className="h-6 w-6 text-white" />
                    </div>
                    <span className="text-xl font-bold text-[#00387b]">
                      Kamer van Koophandel
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 mt-1">
                    Postbus 48
                    <br />
                    3500 AA Utrecht
                    <br />
                    088-5851585
                  </p>
                  <BarcodePlaceholder />
                </div>
                <div className="text-xs text-gray-600 text-right">
                  <p>Handelsregister</p>
                  <p>www.kvk.nl/contact</p>
                  <p>Referentie: HR-{Math.floor(Math.random() * 1000000)}</p>
                  <p>Datum: {today}</p>
                </div>
              </div>
            </div>
            {/* Recipient Address */}
            <div className="mb-6">
              <p className="text-sm font-medium">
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
            <div className="mb-5 bg-gray-50 p-3 border-l-4 border-[#00387b]">
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <p className="text-sm font-bold">Onderwerp:</p>
                  <p className="text-sm font-bold">KVK-nummer:</p>
                  <p className="text-sm font-bold">Datum:</p>
                </div>
                <div className="col-span-2">
                  <p className="text-sm">
                    Activering digitale toegang tot uw handelsregisterdossier
                  </p>
                  <p className="text-sm">[KVK Number]</p>
                  <p className="text-sm">{today}</p>
                </div>
              </div>
            </div>
            {/* Letter Content */}
            <div className="space-y-3 mb-6 text-sm">
              <p>Geachte heer/mevrouw,</p>
              <p>
                Volgens onze gegevens staat uw onderneming ingeschreven in het
                Handelsregister met KvK-nummer [KVK Number]. Als ondernemer met
                een Nederlandse vennootschap heeft u bepaalde wettelijke
                verplichtingen waaraan u moet voldoen.
              </p>
              <p className="font-bold">
                Belangrijk om te weten over uw Nederlandse vennootschap
              </p>
              <p>
                Wij bieden u nu een efficiënte oplossing voor het beheer van uw
                Nederlandse onderneming. Via ons digitale platform kunt u
                eenvoudig voldoen aan alle wettelijke verplichtingen.
              </p>
              {/* QR Code repositioned to be next to the bullet points */}
              <div className="bg-[#e6f2ff] border border-[#00387b] p-3 rounded-md">
                <p className="font-bold mb-1 text-[#00387b] text-sm">
                  Activeer vandaag nog uw digitale toegang om:
                </p>
                <div className="flex items-start">
                  <div className="flex-1">
                    <ul className="space-y-1">
                      <li className="flex items-start">
                        <CheckIcon className="h-4 w-4 text-[#00387b] mr-1.5 flex-shrink-0 mt-0.5" />
                        <span className="text-sm">
                          Uw BTW-compliance verplichtingen eenvoudig te beheren
                        </span>
                      </li>
                      <li className="flex items-start">
                        <CheckIcon className="h-4 w-4 text-[#00387b] mr-1.5 flex-shrink-0 mt-0.5" />
                        <span className="text-sm">
                          Uw VPB (vennootschapsbelasting) compliance te regelen
                        </span>
                      </li>
                      <li className="flex items-start">
                        <CheckIcon className="h-4 w-4 text-[#00387b] mr-1.5 flex-shrink-0 mt-0.5" />
                        <span className="text-sm">
                          Uw corporate structuur bij te werken wanneer nodig
                        </span>
                      </li>
                      <li className="flex items-start">
                        <CheckIcon className="h-4 w-4 text-[#00387b] mr-1.5 flex-shrink-0 mt-0.5" />
                        <span className="text-sm">
                          Nederlandse fiscale identificatienummers aan te vragen
                        </span>
                      </li>
                    </ul>
                  </div>
                  <div className="ml-4 flex-shrink-0">
                    <QRCodePlaceholder />
                  </div>
                </div>
              </div>
              <p>
                Uw registratie in het Handelsregister vereist dat u voldoet aan
                verschillende wettelijke verplichtingen. Het niet naleven
                hiervan kan leiden tot boetes en andere sancties van de
                Belastingdienst.
              </p>
              <p className="font-bold">Hoe activeert u uw digitale toegang?</p>
              {/* Activation instructions without QR code (moved above) */}
              <div className="my-4 ml-4">
                <p className="font-medium mb-1 text-sm">
                  Scan de QR-code hierboven met uw smartphone of tablet
                </p>
                <p className="text-xs text-gray-600 mb-3">
                  Of ga naar:{' '}
                  <span className="text-[#00387b]">
                    www.handelsregister-online.nl/activate
                  </span>{' '}
                  en voer uw KvK-nummer in
                </p>
                <button className="flex items-center bg-[#00387b] text-white px-3 py-1.5 rounded-md text-sm">
                  Activeer nu <ArrowRightIcon className="ml-1.5 h-3.5 w-3.5" />
                </button>
              </div>
              <p>
                Na activatie krijgt u direct toegang tot ons platform waar u
                eenvoudig uw Nederlandse vennootschap kunt beheren. Onze
                specialisten staan klaar om u te ondersteunen bij alle
                compliance-vraagstukken.
              </p>
              <p>
                Heeft u vragen? Neem dan gerust contact met ons op via
                info@handelsregister-online.nl of bel naar 088-5851585.
              </p>
              <p className="mt-6">
                Met vriendelijke groet,
                <br />
                <br />
                <span className="font-bold">Afdeling Handelsregisterzaken</span>
                <br />
                <br />
                <br />
                J. de Vries
                <br />
                Registerhouder
              </p>
            </div>
            {/* Footer */}
            <div className="mt-auto">
              <div className="bg-[#00387b] text-white p-3 text-xs">
                <div className="flex justify-between">
                  <p>
                    Handelsregister | KvK: 59581883 |
                    www.handelsregister-online.nl
                  </p>
                  <p>Referentie: HR-{Math.floor(Math.random() * 1000000)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>}
      {/* English Version */}
      {showEnglishVersion && <div className="max-w-[210mm] mx-auto bg-white shadow-md print:shadow-none">
          {/* A4 Letter Container */}
          <div className="p-6 w-[210mm] h-[297mm] flex flex-col border border-gray-200 print:border-0" style={{
        pageBreakInside: 'avoid'
      }}>
            {/* Header with Blue Bar */}
            <div className="border-b-4 border-[#00387b] pb-2 mb-4">
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center">
                    <div className="bg-[#00387b] p-1.5 rounded mr-2">
                      <BuildingIcon className="h-6 w-6 text-white" />
                    </div>
                    <span className="text-xl font-bold text-[#00387b]">
                      Chamber of Commerce
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 mt-1">
                    P.O. Box 48
                    <br />
                    3500 AA Utrecht
                    <br />
                    +31 88-5851585
                  </p>
                  <BarcodePlaceholder />
                </div>
                <div className="text-xs text-gray-600 text-right">
                  <p>Commercial Register</p>
                  <p>www.kvk.nl/contact</p>
                  <p>Reference: HR-{Math.floor(Math.random() * 1000000)}</p>
                  <p>Date: {todayEnglish}</p>
                </div>
              </div>
            </div>
            {/* Recipient Address */}
            <div className="mb-6">
              <p className="text-sm font-medium">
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
            <div className="mb-5 bg-gray-50 p-3 border-l-4 border-[#00387b]">
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <p className="text-sm font-bold">Subject:</p>
                  <p className="text-sm font-bold">Chamber of Commerce No.:</p>
                  <p className="text-sm font-bold">Date:</p>
                </div>
                <div className="col-span-2">
                  <p className="text-sm">
                    Activation of digital access to your commercial register
                    file
                  </p>
                  <p className="text-sm">[KVK Number]</p>
                  <p className="text-sm">{todayEnglish}</p>
                </div>
              </div>
            </div>
            {/* Letter Content */}
            <div className="space-y-3 mb-6 text-sm">
              <p>Dear Sir/Madam,</p>
              <p>
                According to our records, your company is registered in the
                Commercial Register with Chamber of Commerce number [KVK
                Number]. As an entrepreneur with a Dutch entity, you have
                certain legal obligations that you must comply with.
              </p>
              <p className="font-bold">
                Important information about your Dutch entity
              </p>
              <p>
                We now offer you an efficient solution for managing your Dutch
                business. Through our digital platform, you can easily comply
                with all legal requirements.
              </p>
              {/* QR Code repositioned to be next to the bullet points */}
              <div className="bg-[#e6f2ff] border border-[#00387b] p-3 rounded-md">
                <p className="font-bold mb-1 text-[#00387b] text-sm">
                  Activate your digital access today to:
                </p>
                <div className="flex items-start">
                  <div className="flex-1">
                    <ul className="space-y-1">
                      <li className="flex items-start">
                        <CheckIcon className="h-4 w-4 text-[#00387b] mr-1.5 flex-shrink-0 mt-0.5" />
                        <span className="text-sm">
                          Easily manage your VAT compliance obligations
                        </span>
                      </li>
                      <li className="flex items-start">
                        <CheckIcon className="h-4 w-4 text-[#00387b] mr-1.5 flex-shrink-0 mt-0.5" />
                        <span className="text-sm">
                          Handle your Corporate Income Tax (VPB) compliance
                        </span>
                      </li>
                      <li className="flex items-start">
                        <CheckIcon className="h-4 w-4 text-[#00387b] mr-1.5 flex-shrink-0 mt-0.5" />
                        <span className="text-sm">
                          Update your corporate structure when necessary
                        </span>
                      </li>
                      <li className="flex items-start">
                        <CheckIcon className="h-4 w-4 text-[#00387b] mr-1.5 flex-shrink-0 mt-0.5" />
                        <span className="text-sm">
                          Apply for Dutch tax identification numbers
                        </span>
                      </li>
                    </ul>
                  </div>
                  <div className="ml-4 flex-shrink-0">
                    <QRCodePlaceholder />
                  </div>
                </div>
              </div>
              <p>
                Your registration in the Commercial Register requires that you
                comply with various legal obligations. Failure to comply may
                result in fines and other sanctions from the Dutch Tax
                Authority.
              </p>
              <p className="font-bold">How to activate your digital access?</p>
              {/* Activation instructions without QR code (moved above) */}
              <div className="my-4 ml-4">
                <p className="font-medium mb-1 text-sm">
                  Scan the QR code above with your smartphone or tablet
                </p>
                <p className="text-xs text-gray-600 mb-3">
                  Or go to:{' '}
                  <span className="text-[#00387b]">
                    www.commercial-register-online.nl/activate
                  </span>{' '}
                  and enter your Chamber of Commerce number
                </p>
                <button className="flex items-center bg-[#00387b] text-white px-3 py-1.5 rounded-md text-sm">
                  Activate now <ArrowRightIcon className="ml-1.5 h-3.5 w-3.5" />
                </button>
              </div>
              <p>
                After activation, you will immediately gain access to our
                platform where you can easily manage your Dutch entity. Our
                specialists are ready to support you with all compliance issues.
              </p>
              <p>
                Do you have any questions? Please feel free to contact us at
                info@commercial-register-online.nl or call +31 88-5851585.
              </p>
              <p className="mt-6">
                Yours sincerely,
                <br />
                <br />
                <span className="font-bold">
                  Commercial Register Department
                </span>
                <br />
                <br />
                <br />
                J. de Vries
                <br />
                Register Administrator
              </p>
            </div>
            {/* Footer */}
            <div className="mt-auto">
              <div className="bg-[#00387b] text-white p-3 text-xs">
                <div className="flex justify-between">
                  <p>
                    Commercial Register | CoC: 59581883 |
                    www.commercial-register-online.nl
                  </p>
                  <p>Reference: HR-{Math.floor(Math.random() * 1000000)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>}
      {/* Print styles to ensure proper A4 dimensions */}
      <style jsx global>{`
        @media print {
          @page {
            size: A4;
            margin: 0;
          }
          body {
            margin: 0;
            padding: 0;
          }
        }
      `}</style>
    </div>;
}