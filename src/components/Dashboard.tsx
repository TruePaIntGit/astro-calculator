import React, { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

const Dashboard: React.FC = () => {
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user)
    })
  }, [])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    window.location.href = '/login'
  }

  return (
    <div className="dashboard">
      <h1>Астрономический калькулятор</h1>
      <p>Добро пожаловать, {user?.email}</p>
      <button onClick={handleLogout}>Выйти</button>
    </div>
  )
}

export default Dashboard