import { X } from "lucide-react";
import { roomTypes } from "@/lib/packages";

interface RoomSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRoomSelect: (roomType: string) => void;
}

export default function RoomSelectionModal({ isOpen, onClose, onRoomSelect }: RoomSelectionModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 m-4 max-w-md w-full">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Oda Seçimi</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="h-5 w-5" />
          </button>
        </div>
        
        <div className="space-y-4">
          {roomTypes.map((room) => (
            <div 
              key={room.id}
              onClick={() => onRoomSelect(room.id)}
              className="border rounded-lg p-4 hover:border-ocean cursor-pointer transition-colors"
            >
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-medium">{room.name}</h4>
                  <p className="text-sm text-gray-500">{room.description}</p>
                </div>
                <div className="text-right">
                  <span className={`font-semibold ${room.priceExtra > 0 ? 'text-ocean' : ''}`}>
                    {room.priceExtra > 0 ? `+${room.priceExtra.toLocaleString('tr-TR')} TL/gece` : 'Dahil'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
