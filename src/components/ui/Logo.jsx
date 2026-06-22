import logoIcon from '../../assets/logo-icon.png'
import logoFull from '../../assets/postureasy-logo.png'
import './Logo.css'

export default function Logo({ size = 'md', full = false }) {
  if (full) {
    return (
      <img
        src={logoFull}
        alt="PosturEasy"
        className={`logo-full logo-full--${size}`}
      />
    )
  }

  return (
    <div className={`logo logo--${size}`}>
      <img
        src={logoIcon}
        alt="PosturEasy"
        className="logo__img"
      />
      <span className="logo__text">
        <span className="logo__postur">POSTUR</span>
        <span className="logo__easy">EASY</span>
      </span>
    </div>
  )
}
