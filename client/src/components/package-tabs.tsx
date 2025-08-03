import { Waves, Users, Utensils, Mountain, Palette, Bed } from "lucide-react";
import { packages } from "@/lib/packages";

interface PackageTabsProps {
  currentPackage: string;
  onPackageChange: (packageId: string) => void;
  onSelectRoom: (packageId: string) => void;
}

export default function PackageTabs({ currentPackage, onPackageChange, onSelectRoom }: PackageTabsProps) {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'spa': return <Waves className="h-4 w-4 mr-2" />;
      case 'users': return <Users className="h-4 w-4 mr-2" />;
      case 'utensils': return <Utensils className="h-4 w-4 mr-2" />;
      case 'mountain': return <Mountain className="h-4 w-4 mr-2" />;
      case 'palette': return <Palette className="h-4 w-4 mr-2" />;
      default: return <Waves className="h-4 w-4 mr-2" />;
    }
  };

  const currentPackageInfo = packages.find(pkg => pkg.id === currentPackage);

  return (
    <>
      {/* Tab Headers */}
      <div className="border-b border-gray-200 mb-8">
        <nav className="-mb-px flex space-x-8 overflow-x-auto">
          {packages.map((pkg) => (
            <button
              key={pkg.id}
              onClick={() => onPackageChange(pkg.id)}
              className={`tab-button whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                currentPackage === pkg.id
                  ? 'border-ocean text-ocean'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {getIcon(pkg.icon)}
              {pkg.name}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      {currentPackageInfo && (
        <div className="mb-8">
          <div className="flex flex-col md:flex-row justify-between items-start mb-6">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">{currentPackageInfo.name}</h2>
              <p className="text-lg text-gray-600 mb-4">{currentPackageInfo.description}</p>
              <div className="flex items-center space-x-4">
                <span className="text-2xl font-bold text-ocean">
                  {currentPackageInfo.price.toLocaleString('tr-TR')} TL
                </span>
                <span className="text-gray-500">kişi başı / gece</span>
              </div>
            </div>
            <button 
              onClick={() => onSelectRoom(currentPackage)}
              className="bg-ocean text-white px-6 py-3 rounded-lg hover:bg-ocean hover:bg-opacity-90 transition-colors mt-4 md:mt-0"
            >
              <Bed className="h-4 w-4 mr-2 inline" />
              Oda Seç
            </button>
          </div>

          {/* Photo Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {currentPackageInfo.images.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`${currentPackageInfo.name} görsel ${index + 1}`}
                className="rounded-lg shadow-md w-full h-48 object-cover"
              />
            ))}
          </div>

          {/* 5-Day Program */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">5 Günlük Program Akışı</h3>
            
            {currentPackageInfo.program.map((day) => (
              <div key={day.day} className="bg-white rounded-lg p-6 shadow-sm">
                <h4 className="font-semibold text-ocean mb-3">
                  {day.day}. Gün: {day.title}
                </h4>
                <ul className="space-y-2 text-gray-700">
                  {day.activities.map((activity, index) => (
                    <li key={index} className="text-sm leading-relaxed">
                      {activity}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
