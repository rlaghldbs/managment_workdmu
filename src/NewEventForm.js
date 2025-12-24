import { useState } from "react";
import { Calendar, MapPin, Users, User, Building2, FileText, CheckCircle } from "lucide-react";

export function NewEventForm({ onClose }) {
  const [formData, setFormData] = useState({
    eventName: "",
    eventDateTime: "",
    eventLocation: "",
    department: "학생처",
    manager: "김관리",
    attendees: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      
      // Reset after showing success
      setTimeout(() => {
        setSubmitted(false);
        setFormData({
          eventName: "",
          eventDateTime: "",
          eventLocation: "",
          department: "학생처",
          manager: "김관리",
          attendees: ""
        });
        onClose?.();
      }, 1500);
    }, 1000);
  };

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
      {/* Form Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-6">
        <h2 className="text-white text-2xl">새 행사 등록</h2>
        <p className="text-blue-100 mt-1">행사 정보를 입력해주세요</p>
      </div>

      {/* Form Content */}
      <form onSubmit={handleSubmit} className="p-8 space-y-6">
        {/* Event Name */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-slate-700">
            <FileText className="w-4 h-4 text-blue-600" />
            행사 이름
            <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="eventName"
            value={formData.eventName}
            onChange={handleChange}
            required
            placeholder="예: 2025년 신입생 환영회"
            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none hover:border-slate-400"
          />
        </div>

        {/* Event Date & Time */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-slate-700">
            <Calendar className="w-4 h-4 text-blue-600" />
            행사 일시
            <span className="text-red-500">*</span>
          </label>
          <input
            type="datetime-local"
            name="eventDateTime"
            value={formData.eventDateTime}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none hover:border-slate-400"
          />
        </div>

        {/* Event Location */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-slate-700">
            <MapPin className="w-4 h-4 text-blue-600" />
            행사 장소
            <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="eventLocation"
            value={formData.eventLocation}
            onChange={handleChange}
            required
            placeholder="예: 대강당 1층"
            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none hover:border-slate-400"
          />
        </div>

        {/* Department and Manager Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Department */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-slate-700">
              <Building2 className="w-4 h-4 text-blue-600" />
              주관 부서
              <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="department"
              value={formData.department}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none hover:border-slate-400 bg-slate-50"
            />
          </div>

          {/* Manager */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-slate-700">
              <User className="w-4 h-4 text-blue-600" />
              담당자
              <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="manager"
              value={formData.manager}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none hover:border-slate-400 bg-slate-50"
            />
          </div>
        </div>

        {/* Attendees List */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-slate-700">
            <Users className="w-4 h-4 text-blue-600" />
            참석자 명단
          </label>
          <textarea
            name="attendees"
            value={formData.attendees}
            onChange={handleChange}
            rows={5}
            placeholder="참석자 이름을 입력해주세요. (한 줄에 한 명씩)"
            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none resize-y hover:border-slate-400"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting || submitted}
          className={`w-full py-4 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 ${
            submitted
              ? "bg-green-600 hover:bg-green-700"
              : "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
          } text-white shadow-lg hover:shadow-xl disabled:opacity-70 disabled:cursor-not-allowed`}
        >
          {submitted ? (
            <>
              <CheckCircle className="w-5 h-5" />
              행사가 생성되었습니다!
            </>
          ) : isSubmitting ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              생성 중...
            </>
          ) : (
            "행사 생성"
          )}
        </button>

        {/* Helper Text */}
        <p className="text-center text-slate-500 text-sm">
          <span className="text-red-500">*</span> 표시된 항목은 필수입니다
        </p>
      </form>
    </div>
  );
}