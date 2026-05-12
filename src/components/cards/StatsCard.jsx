function StatsCard({ title, value, icon, color }) {
  return (

    <div className="bg-white p-6 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300">

      <div className="flex justify-between items-center">

        <div>

          <p className="text-slate-500">
            {title}
          </p>

          <h2 className="text-4xl font-bold mt-3">
            {value}
          </h2>

        </div>

        <div className={`${color} text-white p-5 rounded-2xl shadow-lg`}>
          {icon}
        </div>

      </div>

    </div>

  )
}

export default StatsCard