/** Abol: the first of three rounds. Poured once a message has really been sent. */
export default function Coffee() {
  return (
    <svg viewBox="0 0 220 190" className="coffee h-44 w-auto" role="img" aria-label="Coffee being poured from a jebena into a small cup">
      {/* Steam */}
      <g fill="none" stroke="#8a8174" strokeWidth="2" strokeLinecap="round">
        <path className="coffee-steam" d="M96 112c-6-9 6-14 0-24s5-13 1-21" />
        <path className="coffee-steam" style={{ animationDelay: "3.1s" }} d="M112 112c-6-9 6-14 0-24s5-13 1-21" />
      </g>
      {/* Saucer and cup */}
      <ellipse cx="104" cy="172" rx="50" ry="9" fill="#fffdf8" stroke="#221d17" strokeOpacity=".25" />
      <path d="M74 124c0 28 10 44 22 46h16c12-2 22-18 22-46z" fill="#fffdf8" stroke="#221d17" strokeOpacity=".3" />
      <path d="M77 141c14 7 40 7 54 0" fill="none" stroke="var(--accent)" strokeWidth="3" />
      <ellipse cx="104" cy="124" rx="30" ry="9" fill="#f1e9da" stroke="#221d17" strokeOpacity=".3" />
      <ellipse className="coffee-fill" cx="104" cy="126" rx="26" ry="6.6" fill="#3b2213" />
      {/* Stream */}
      <path className="coffee-stream" d="M106 58C104 78 104 100 104 125" pathLength={1} fill="none" stroke="#3b2213" strokeWidth="3.4" strokeLinecap="round" />
      {/* Jebena */}
      <g className="coffee-jebena">
        <path d="M150 48c-14-2-24 1-42 9l3 5c14-3 24-2 35 6z" fill="#2b211b" />
        <path d="M180 30c26 4 30 34 4 42" fill="none" stroke="#2b211b" strokeWidth="6" strokeLinecap="round" />
        <path d="M157 20h18l3 24c14 6 20 17 18 29-3 15-16 22-30 22s-27-7-30-22c-2-12 4-23 18-29z" fill="#2b211b" />
        <path d="M154 20c2-9 22-9 24 0z" fill="#a9713f" />
        <path d="M142 62c14 5 34 5 48 0" fill="none" stroke="#a9713f" strokeWidth="1.6" strokeDasharray="3 4" />
      </g>
    </svg>
  )
}
