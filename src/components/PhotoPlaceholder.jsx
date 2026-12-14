export default function PhotoPlaceholder({ label = 'Photo coming soon', tall = false }) {
  return (
    <div className={tall ? 'photo-placeholder tall' : 'photo-placeholder'} role="img" aria-label={label}>
      <div className="sun-rays" />
      <span>{label}</span>
    </div>
  )
}
