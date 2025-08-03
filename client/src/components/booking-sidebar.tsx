import { Calendar, User, UserCheck, Minus, Plus } from "lucide-react";
import { packages, roomTypes } from "@/lib/packages";

interface BookingSidebarProps {
  currentPackage: string;
  checkinDate: string;
  onCheckinDateChange: (date: string) => void;
  adultCount: number;
  onAdultCountChange: (count: number) => void;
  childCount: number;
  onChildCountChange: (count: number) => void;
  selectedRoom: string;
  onReservation: () => void;
}

export default function BookingSidebar({
  currentPackage,
  checkinDate,
  onCheckinDateChange,
  adultCount,
  onAdultCountChange,
  childCount,
  onChildCountChange,
  selectedRoom,
  onReservation
}: BookingSidebarProps) {
  const currentPackageInfo = packages.find(pkg => pkg.id === currentPackage);
  const selectedRoomInfo = roomTypes.find(room => room.id === selectedRoom);
  
  const updateCheckout = () => {
    if (checkinDate) {
      const checkin = new Date(checkinDate);
      const checkout = new Date(checkin);
      checkout.setDate(checkout.getDate() + 6);
      
      const options: Intl.DateTimeFormatOptions = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        weekday: 'long'
      };
      return checkout.toLocaleDateString('tr-TR', options);
    }
    return 'Tarih seçin';
  };

  const changeGuests = (type: 'adult' | 'child', change: number) => {
    if (type === 'adult') {
      const newCount = adultCount + change;
      if (newCount >= 1) {
        onAdultCountChange(newCount);
      }
    } else {
      const newCount = childCount + change;
      if (newCount >= 0) {
        onChildCountChange(newCount);
      }
    }
  };

  const totalGuests = adultCount + childCount;
  const nightlyRate = currentPackageInfo?.price || 0;
  const roomExtra = selectedRoomInfo?.priceExtra || 0;
  const totalNightlyRate = nightlyRate + roomExtra;
  const totalPrice = totalNightlyRate * totalGuests * 5; // 5 nights

  // Set minimum date to today
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="sticky top-24 bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-xl font-semibold text-gray-900 mb-4">Rezervasyon Yap</h3>
      
      {/* Date Selection */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          <Calendar className="inline h-4 w-4 mr-1" />
          Giriş Tarihi
        </label>
        <input 
          type="date" 
          value={checkinDate}
          min={today}
          onChange={(e) => onCheckinDateChange(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-ocean focus:border-ocean" 
        />
        
        <div className="mt-3 p-3 bg-gray-50 rounded-lg">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Çıkış Tarihi:</span>
            <span className="font-medium">{updateCheckout()}</span>
          </div>
          <div className="flex justify-between text-sm mt-1">
            <span className="text-gray-600">Toplam Gece:</span>
            <span className="font-medium">5 gece</span>
          </div>
        </div>
      </div>

      {/* Guest Selection */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          <User className="inline h-4 w-4 mr-1" />
          Misafir Sayısı
        </label>
        
        <div className="border border-gray-300 rounded-lg p-4 space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <span className="font-medium">Yetişkin</span>
              <p className="text-sm text-gray-500">13 yaş ve üzeri</p>
            </div>
            <div className="flex items-center space-x-3">
              <button 
                onClick={() => changeGuests('adult', -1)}
                className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:border-ocean"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="font-medium">{adultCount}</span>
              <button 
                onClick={() => changeGuests('adult', 1)}
                className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:border-ocean"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>
          
          <div className="flex justify-between items-center">
            <div>
              <span className="font-medium">Çocuk</span>
              <p className="text-sm text-gray-500">2-12 yaş arası</p>
            </div>
            <div className="flex items-center space-x-3">
              <button 
                onClick={() => changeGuests('child', -1)}
                className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:border-ocean"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="font-medium">{childCount}</span>
              <button 
                onClick={() => changeGuests('child', 1)}
                className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:border-ocean"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Price Calculation */}
      <div className="mb-6 p-4 bg-gray-50 rounded-lg">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Paket:</span>
            <span>{currentPackageInfo?.name}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Kişi Başı Fiyat:</span>
            <span>{nightlyRate.toLocaleString('tr-TR')} TL/gece</span>
          </div>
          {roomExtra > 0 && (
            <div className="flex justify-between text-sm">
              <span>Oda Ek Ücreti:</span>
              <span>+{roomExtra.toLocaleString('tr-TR')} TL/gece</span>
            </div>
          )}
          <div className="flex justify-between text-sm">
            <span>Toplam Kişi:</span>
            <span>{totalGuests} kişi</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Gece Sayısı:</span>
            <span>5 gece</span>
          </div>
          <hr className="my-2" />
          <div className="flex justify-between font-semibold text-lg">
            <span>Toplam Tutar:</span>
            <span className="text-ocean">{totalPrice.toLocaleString('tr-TR')} TL</span>
          </div>
        </div>
      </div>

      {/* Reserve Button */}
      <button 
        onClick={onReservation}
        className="w-full bg-ocean text-white py-3 px-4 rounded-lg hover:bg-ocean hover:bg-opacity-90 transition-colors font-medium"
      >
        <UserCheck className="inline h-4 w-4 mr-2" />
        Rezervasyon Yap
      </button>

      <p className="text-xs text-gray-500 mt-3 text-center">
        * Fiyatlar kişi başı ve gecelik olarak hesaplanmıştır
      </p>
    </div>
  );
}
