/* DataDams logo: blue glass badge with white mark + wordmark.
   The glossy highlight on the upper half gives the glass feel (see .logo in ui.css).
   Same artwork as public/brand/logo.svg and the favicon. */
export default function Logo() {
  return (
    <span className="logo">
      <svg viewBox="0 0 64 64" width="24" height="24" aria-hidden="true">
        <path d="M15 14h12.5a18 18 0 0 1 0 36H15z" fill="none" stroke="#fff" strokeWidth="5" strokeLinejoin="round" />
        <rect x="21" y="33" width="4.6" height="10" rx="1.3" fill="#fff" />
        <rect x="27.5" y="27" width="4.6" height="16" rx="1.3" fill="#fff" />
        <rect x="34" y="21" width="4.6" height="22" rx="1.3" fill="#fff" />
        <path d="M7 48c10-7 20 4 31-2 5-2.7 9-6.5 13-6.5" fill="none" stroke="#bfe0ff" strokeWidth="4" strokeLinecap="round" />
      </svg>
      <span className="logo-txt">DataDams</span>
    </span>
  )
}
