import './Input.css'

export default function Input({ label, icon, type = 'text', className = '', ...props }) {
  return (
    <div className={`input-group ${className}`}>
      {label && <label className="input-group__label">{label}</label>}
      <div className="input-group__wrapper">
        {icon && <span className="input-group__icon">{icon}</span>}
        <input type={type} className="input-group__field" {...props} />
      </div>
    </div>
  )
}
