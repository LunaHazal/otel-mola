import { useState } from "react";
import { Phone, Mail, Facebook, Instagram, Twitter, Leaf, Heart, Star } from "lucide-react";
import PackageTabs from "@/components/package-tabs";
import BookingSidebar from "@/components/booking-sidebar";
import RoomSelectionModal from "@/components/room-selection-modal";
import ReservationModal from "@/components/reservation-modal";

export default function Home() {
  const [isRoomModalOpen, setIsRoomModalOpen] = useState(false);
  const [isReservationModalOpen, setIsReservationModalOpen] = useState(false);
  const [currentPackage, setCurrentPackage] = useState('wellness');
  const [checkinDate, setCheckinDate] = useState('');
  const [adultCount, setAdultCount] = useState(1);
  const [childCount, setChildCount] = useState(0);
  const [selectedRoom, setSelectedRoom] = useState('standard');

  const handleSelectRoom = (packageId: string) => {
    setCurrentPackage(packageId);
    setIsRoomModalOpen(true);
  };

  const handleRoomSelect = (roomType: string) => {
    setSelectedRoom(roomType);
    setIsRoomModalOpen(false);
  };

  const handleReservation = () => {
    if (!checkinDate) {
      alert('Lütfen giriş tarihini seçin.');
      return;
    }
    setIsReservationModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-2xl font-bold text-ocean">Sinop Mola Otel</h1>
                <p className="text-xs text-gray-500">Doğada Huzur, Denizde Keyif</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="hidden md:flex items-center space-x-2 text-sm text-gray-600">
                <Phone className="h-4 w-4 text-ocean" />
                <span>+90 (368) 261 10 00</span>
              </div>
              <div className="hidden md:flex items-center space-x-2 text-sm text-gray-600">
                <Mail className="h-4 w-4 text-ocean" />
                <span>info@sinopmolahotel.com</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative">
        <div 
          className="h-96 bg-cover bg-center bg-gray-300 relative"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=600')"
          }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-40"></div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
            <div className="text-white">
              <h1 className="text-4xl md:text-6xl font-bold mb-4">Sinop'ta Unutulmaz Tatil</h1>
              <p className="text-xl md:text-2xl mb-8">5 farklı konseptte özel tatil paketleri ile doğanın kalbinde huzur bulun</p>
              <div className="flex flex-wrap gap-4">
                <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-lg px-4 py-2">
                  <Leaf className="inline h-5 w-5 text-warm-gold mr-2" />
                  <span>Doğa İçinde</span>
                </div>
                <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-lg px-4 py-2">
                  <Heart className="inline h-5 w-5 text-warm-gold mr-2" />
                  <span>5 Günlük Deneyim</span>
                </div>
                <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-lg px-4 py-2">
                  <Star className="inline h-5 w-5 text-warm-gold mr-2" />
                  <span>Premium Hizmet</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="lg:flex lg:gap-8">
          {/* Package Tabs and Content */}
          <div className="lg:flex-1">
            <PackageTabs 
              currentPackage={currentPackage} 
              onPackageChange={setCurrentPackage}
              onSelectRoom={handleSelectRoom}
            />
          </div>

          {/* Booking Sidebar */}
          <div className="lg:w-96 mt-8 lg:mt-0">
            <BookingSidebar
              currentPackage={currentPackage}
              checkinDate={checkinDate}
              onCheckinDateChange={setCheckinDate}
              adultCount={adultCount}
              onAdultCountChange={setAdultCount}
              childCount={childCount}
              onChildCountChange={setChildCount}
              selectedRoom={selectedRoom}
              onReservation={handleReservation}
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Sinop Mola Otel</h3>
              <p className="text-gray-300 mb-4">Doğada huzur, denizde keyif. Sinop'un eşsiz güzelliklerinde unutulmaz tatil deneyimi.</p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-300 hover:text-white">
                  <Facebook className="h-5 w-5" />
                </a>
                <a href="#" className="text-gray-300 hover:text-white">
                  <Instagram className="h-5 w-5" />
                </a>
                <a href="#" className="text-gray-300 hover:text-white">
                  <Twitter className="h-5 w-5" />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">İletişim</h4>
              <div className="space-y-2 text-gray-300">
                <p><i className="fas fa-map-marker-alt mr-2"></i>Sinop Merkez, Türkiye</p>
                <p><Phone className="inline h-4 w-4 mr-2" />+90 (368) 261 10 00</p>
                <p><Mail className="inline h-4 w-4 mr-2" />info@sinopmolahotel.com</p>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Paketler</h4>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-white">Wellness Paketi</a></li>
                <li><a href="#" className="hover:text-white">Aile Paketi</a></li>
                <li><a href="#" className="hover:text-white">Gastronomi Paketi</a></li>
                <li><a href="#" className="hover:text-white">Macera Paketi</a></li>
                <li><a href="#" className="hover:text-white">İlham ve Sanat Paketi</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Hızlı Bağlantılar</h4>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-white">Hakkımızda</a></li>
                <li><a href="#" className="hover:text-white">Odalarımız</a></li>
                <li><a href="#" className="hover:text-white">Restoranımız</a></li>
                <li><a href="#" className="hover:text-white">Aktiviteler</a></li>
                <li><a href="#" className="hover:text-white">İletişim</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-300">
            <p>&copy; 2024 Sinop Mola Otel. Tüm hakları saklıdır.</p>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <RoomSelectionModal
        isOpen={isRoomModalOpen}
        onClose={() => setIsRoomModalOpen(false)}
        onRoomSelect={handleRoomSelect}
      />

      <ReservationModal
        isOpen={isReservationModalOpen}
        onClose={() => setIsReservationModalOpen(false)}
      />
    </div>
  );
}
