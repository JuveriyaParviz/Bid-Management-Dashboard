import {BrowserRouter, Routes, Route} from 'react-router-dom'

import BidList from './components/BidList'
import BidDetails from './components/BidDetails'
import Sidebar from './components/Sidebar'

const App = () => {
  return (
    <BrowserRouter>
      <div
        style={{
          display: 'flex',
          minHeight: '100vh',
        }}
      >
        <Sidebar />

        <div
          style={{
            flex: 1,
            padding: '20px',
            backgroundColor: '#f1f5f9',
          }}
        >
          <Routes>
            <Route path="/" element={<BidList />} />

            <Route path="/bid/:id" element={<BidDetails />} />

            <Route path="/pod" element={<h1>POD Module</h1>} />

            <Route path="/vendor" element={<h1>Vendor Module</h1>} />

            <Route path="/user" element={<h1>User Module</h1>} />

            <Route path="/settings" element={<h1>Settings</h1>} />

            <Route path="/profile" element={<h1>Profile</h1>} />

            <Route path="/contact" element={<h1>Contact Us</h1>} />

            <Route path="/logout" element={<h1>Logout</h1>} />

            <Route path="*" element={<h1>Page Not Found</h1>} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  )
}

export default App