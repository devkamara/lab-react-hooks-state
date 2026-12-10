import React, { useState } from 'react'


const DarkModeToggle = ({ isDarkMode, setIsDarkMode }) => {
  // TODO: Implement dark mode toggle logic

  const toggleDarkMode = () => {
    setIsDarkMode((prevIsDarkMode) => !prevIsDarkMode);
  };

  return (
    <button onClick={toggleDarkMode}>
      {isDarkMode ? 'toggle Light Mode' : 'toggle Dark Mode'}
    </button>
  )
}

export default DarkModeToggle
