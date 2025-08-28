function DarkModeToggle({ dark, setDark }) {
  return (
    <button className="btn" onClick={() => setDark(!dark)}>
      {dark ? 'Light Mode' : 'Dark Mode'}
    </button>
  )
}

export default DarkModeToggle


