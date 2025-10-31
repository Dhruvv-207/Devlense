const Card = ({ title, children, className = "" }) => {
  return (
    <div className={`bg-white/90 rounded-2xl shadow-xl p-10 border border-blue-100 backdrop-blur-md ${className}`}>
      {title && <h3 className="text-xl font-bold text-gray-900 mb-6">{title}</h3>}
      {children}
    </div>
  )
}

export default Card
