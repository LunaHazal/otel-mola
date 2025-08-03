import { useState } from "react";
import { X, Check } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ReservationModal({ isOpen, onClose }: ReservationModalProps) {
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: ''
  });
  
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const reservationMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await apiRequest('POST', '/api/reservations', data);
      return response.json();
    },
    onSuccess: () => {
      setIsSuccess(true);
      queryClient.invalidateQueries({ queryKey: ['/api/reservations'] });
      toast({
        title: "Rezervasyon Başarılı",
        description: "Rezervasyon talebiniz alındı. En kısa sürede sizinle iletişime geçeceğiz.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Hata",
        description: error.message || "Rezervasyon yapılırken bir hata oluştu.",
        variant: "destructive",
      });
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.customerName || !formData.customerEmail || !formData.customerPhone) {
      toast({
        title: "Eksik Bilgi",
        description: "Lütfen tüm alanları doldurun.",
        variant: "destructive",
      });
      return;
    }

    // In a real app, we would get these values from the parent component
    const reservationData = {
      packageType: 'wellness', // This should come from props
      checkinDate: new Date().toISOString().split('T')[0], // This should come from props
      checkoutDate: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      adultCount: 1, // This should come from props
      childCount: 0, // This should come from props
      roomType: 'standard', // This should come from props
      totalPrice: 75000, // This should be calculated from props
      ...formData
    };

    reservationMutation.mutate(reservationData);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const closeModal = () => {
    setIsSuccess(false);
    setFormData({ customerName: '', customerEmail: '', customerPhone: '' });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 m-4 max-w-md w-full">
        {isSuccess ? (
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Rezervasyon Tamamlandı!</h3>
            <p className="text-gray-600 mb-4">
              Rezervasyon talebiniz başarıyla alındı. En kısa sürede sizinle iletişime geçeceğiz.
            </p>
            <Button onClick={closeModal} className="bg-ocean hover:bg-ocean hover:bg-opacity-90">
              Tamam
            </Button>
          </div>
        ) : (
          <>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">İletişim Bilgileri</h3>
              <button onClick={closeModal} className="text-gray-400 hover:text-gray-600">
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="customerName">Ad Soyad *</Label>
                <Input
                  id="customerName"
                  name="customerName"
                  type="text"
                  value={formData.customerName}
                  onChange={handleInputChange}
                  placeholder="Adınız ve soyadınız"
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="customerEmail">E-posta *</Label>
                <Input
                  id="customerEmail"
                  name="customerEmail"
                  type="email"
                  value={formData.customerEmail}
                  onChange={handleInputChange}
                  placeholder="ornek@email.com"
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="customerPhone">Telefon *</Label>
                <Input
                  id="customerPhone"
                  name="customerPhone"
                  type="tel"
                  value={formData.customerPhone}
                  onChange={handleInputChange}
                  placeholder="0555 123 45 67"
                  required
                />
              </div>
              
              <Button 
                type="submit" 
                className="w-full bg-ocean hover:bg-ocean hover:bg-opacity-90"
                disabled={reservationMutation.isPending}
              >
                {reservationMutation.isPending ? 'Gönderiliyor...' : 'Rezervasyon Talebi Gönder'}
              </Button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
