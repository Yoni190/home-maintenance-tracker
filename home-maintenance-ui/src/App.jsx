import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Login from './pages/Login'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import ProtectedRoute from './components/ProtectedRoute'
import MainLayout from './layouts/MainLayout'
import MaintenanceItems from './pages/MaintenanceItems'
import Categories from './pages/Categories'
import AddCategory from './pages/AddCategory'
import AddMaintenanceItem from './pages/AddMaintenanceItem'
import EditMaintenance from './pages/EditMaintenance'
import Settings from './pages/Settings'
import Subscribe from './pages/Subscribe'
import PaymentSuccess from './pages/PaymentSuccess'
import Register from './pages/Register'
import EditCategory from './pages/EditCategory'




function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route element={<ProtectedRoute />}>
            <Route element={<MainLayout />}>
                <Route path="/" element={<Dashboard />} />
                <Route path="/categories" element={<Categories />} />
                <Route path="/categories/add" element={<AddCategory />} />
                <Route path='/categories/edit/:id' element={<EditCategory />} />
                <Route path="/maintenance-items" element={<MaintenanceItems />} />
                <Route path="/maintenance-items/add" element={<AddMaintenanceItem />} />
                <Route path="/maintenance-items/edit/:id" element={<EditMaintenance />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="/subscribe" element={<Subscribe />} />
                <Route
                    path="/payment-success"
                    element={<PaymentSuccess />}
                />
            </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
