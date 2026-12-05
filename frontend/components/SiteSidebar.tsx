

"use client";

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import {
  BarChart3,
  CircleHelp,
  Gauge,
  Home,
  LayoutDashboard,
  Upload,
  LogOut,
  TrendingUp
} from 'lucide-react'

type Section = 'home' | 'results' | 'races' | 'upload' | 'scoring' | 'progression'

type User = {
  username: string
  email: string
}

export default function SiteSidebar({ active = 'home' }: { active?: Section }) {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    async function loadUser() {
      try {
        const response = await fetch('/api/auth/me')

        if (response.ok) {
          const data = await response.json()
          setUser(data.user)
        }
      } catch {
        console.error('Failed to load user')
      }
    }

    loadUser()
  }, [])

  async function handleLogout() {
    try {
      const response = await fetch('/api/auth/logout', {
        method: 'POST'
      })

      if (response.ok) {
        setUser(null)
        router.replace('/register')
        router.refresh()
      }
    } catch {
      console.error('Logout failed')
    }
  }

  return (
    <>
      <aside className="sidebar">
        <Link href="/" className="brand" aria-label="KartScope home">
          <span className="brand-mark"><Gauge size={19}/></span>
          <span>
            KART<span className="brand-accent">SCOPE</span>
            <small>TIME TRIAL ANALYTICS</small>
          </span>
        </Link>

        <div className="nav-label">WORKSPACE</div>

        <nav className="side-nav" aria-label="Main navigation">
          <Link className={active === 'home' ? 'selected' : ''} href="/">
            <Home size={17}/> Home
          </Link>

          <Link className={active === 'results' ? 'selected' : ''} href="/analysis">
            <LayoutDashboard size={17}/> Race analysis
          </Link>

          <Link className={active === 'races' ? 'selected' : ''} href="/dashboard">
            <BarChart3 size={17}/> Demo races
            <span className="nav-count">02</span>
          </Link>

          <Link className={active === 'upload' ? 'selected' : ''} href="/upload">
            <Upload size={17}/> Analyze video
          </Link>

          <Link className={active === 'progression' ? 'selected' : ''} href="/progression">
            <TrendingUp size={17}/> Skill Progression
          </Link>
        </nav>

        <div className="sidebar-bottom">
          <Link href="/scoring" className={`help-link ${active === 'scoring' ? 'selected' : ''}`}>
            <CircleHelp size={16}/> How scoring works
          </Link>

          {user ? (
            <>
              <div className="user-chip">
                <div className="avatar">
                  {user.username.slice(0, 2).toUpperCase()}
                </div>
                <span>
                  <b>{user.username}</b>
                  <small>{user.email}</small>
                </span>
              </div>

              <button
                type="button"
                onClick={handleLogout}
                className="help-link w-full cursor-pointer"
              >
                <LogOut size={16}/> Log out
              </button>
            </>
          ) : (
            <Link href="/login" className="help-link">
              Log in
            </Link>
          )}
        </div>
      </aside>

      <nav className="mobile-site-nav" aria-label="Mobile navigation">
        <Link className={active === 'home' ? 'selected' : ''} href="/">
          <Home size={17}/> Home
        </Link>

        <Link className={active === 'results' ? 'selected' : ''} href="/analysis">
          <LayoutDashboard size={17}/> Results
        </Link>

        <Link className={active === 'races' ? 'selected' : ''} href="/dashboard">
          <BarChart3 size={17}/> Demos
        </Link>

        <Link className={active === 'upload' ? 'selected' : ''} href="/upload">
          <Upload size={17}/> Analyze
        </Link>

        <Link className={active === 'progression' ? 'selected' : ''} href="/progression">
          <TrendingUp size={17}/> Progression
        </Link>

        {user && (
          <button type="button" onClick={handleLogout}>
            <LogOut size={17}/> Log out
          </button>
        )}
      </nav>
    </>
  )
}
