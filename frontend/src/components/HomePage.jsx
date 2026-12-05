//rfce

import React from 'react'
import Sidebar from "./Sidebar"
import MessageContainer from "./MessageContainer"


const HomePage = () => {
  return (
    <div className="flex items-center justify-center min-h-screen overflow-hidden p-4">
      <div className="flex w-full max-w-6xl h-[85vh] max-h-[800px] overflow-hidden rounded-lg shadow-md bg-gray-400 bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-10 border border-gray-100">
        <Sidebar />
        <div className="flex-1 min-w-0">
          <MessageContainer />
        </div>
      </div>
    </div>
  )
}

export default HomePage;
