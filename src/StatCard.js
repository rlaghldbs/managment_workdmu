export default function StatCard({ title, value, gradient }) {
  return (
    <div className={`relative overflow-hidden rounded-2xl ${gradient} p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}>
      <div className="relative z-10">
        <p className="text-white/90 mb-2">{title}</p>
        <p className="text-white font-bold text-4xl">{value}</p>
      </div>
      <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
    </div>
  );
}