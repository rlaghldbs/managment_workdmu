export default function Header() {  
 // 실제 사용 가능한 로고 이미지 URL
const logoUrl = "https://www.dongyang.ac.kr/sites/dmu/images/common/logo_b.svg";
    return (

    <div>
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
        <div className="px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img src={logoUrl} alt="Logo" className="h-9 object-contain" />
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-slate-600">안녕하세요, <span className="font-semibold text-slate-900">김관리</span>님</p>
              <p className="text-sm text-slate-500">학생처</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-semibold">
              김
            </div>
          </div>
        </div>
      </header>
      </div>);
}