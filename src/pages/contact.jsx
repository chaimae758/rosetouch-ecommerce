import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Phone, Mail, MapPin, Send } from "lucide-react";
import { SendEmail } from "@/integrations/Core";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });
  const [isSending, setIsSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSending(true);

    await SendEmail({
      to: "irosetouch70@gmail.com",
      subject: `رسالة جديدة من ${formData.name}`,
      body: `
        الاسم: ${formData.name}
        البريد الإلكتروني: ${formData.email}
        الهاتف: ${formData.phone}
        
        الرسالة:
        ${formData.message}
      `
    });

    setSent(true);
    setIsSending(false);
    setFormData({ name: "", email: "", phone: "", message: "" });
    
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-pink-500 mb-4">اتصل بنا</h1>
        <p className="text-lg text-gray-600">نحن هنا للإجابة على استفساراتك</p>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <Card className="p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">أرسل لنا رسالة</h2>
            
            {sent && (
              <div className="bg-pink-50 border border-pink-200 text-pink-800 rounded-lg p-4 mb-6">
                تم إرسال رسالتك بنجاح! سنتواصل معك قريباً
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">الاسم</label>
                <Input
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="أدخل اسمك"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">البريد الإلكتروني</label>
                <Input
                  required
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  placeholder="example@email.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">رقم الهاتف</label>
                <Input
                  required
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  placeholder="05-@@@@@@@@"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">الرسالة</label>
                <Textarea
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  placeholder="اكتب رسالتك هنا..."
                  rows={5}
                />
              </div>

              <Button 
                type="submit"
                disabled={isSending}
                className="w-full bg-pink-500 hover:bg-pink-600 gap-2 text-white"
              >
                {isSending ? "جاري الإرسال..." : "إرسال الرسالة"}
                <Send className="w-4 h-4" />
              </Button>
            </form>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-pink-50 rounded-lg flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-pink-500" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">الهاتف</h3>
                <p className="text-gray-600" dir="ltr">+212 658-625403</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-pink-50 rounded-lg flex items-center justify-center flex-shrink-0">
                <Mail className="w-6 h-6 text-pink-500" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">البريد الإلكتروني</h3>
                <p className="text-gray-600">rosetouch70@gmail.com</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-pink-50 rounded-lg flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-pink-500" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">العنوان</h3>
                <p className="text-gray-600">جميع المدن المغربية   </p>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-pink-50 to-pink-100 border-pink-200">
            <h3 className="font-bold text-gray-900 mb-3">ساعات العمل</h3>
            <div className="space-y-2 text-gray-700">
              <div className="flex justify-between">
                <span>الأحد - الخميس</span>
                <span>9:00 ص - 10:00 م</span>
              </div>
              <div className="flex justify-between">
                <span>الجمعة - السبت</span>
                <span>9:00 م - 10:00 ص</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
