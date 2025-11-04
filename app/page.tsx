'use client'

import { useState, useEffect, useMemo } from 'react'
import Link from 'next/link'

interface Job {
  company: string
  companyUrl: string
  position: string
  location: string
  salary?: string
  applyUrl: string
  age: string
  category: string
  type: string
}

interface JobData {
  'intern-usa': Job[]
  'newgrad-usa': Job[]
  'intern-intl': Job[]
  'newgrad-intl': Job[]
}

export default function Home() {
  const [jobData, setJobData] = useState<JobData | null>(null)
  const [activeTab, setActiveTab] = useState<keyof JobData>('intern-usa')
  const [searchQuery, setSearchQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [sortBy, setSortBy] = useState('age')

  useEffect(() => {
    fetch('/data/jobs.json')
      .then(res => res.json())
      .then(data => setJobData(data))
      .catch(err => console.error('Error loading jobs:', err))
  }, [])

  const filteredAndSortedJobs = useMemo(() => {
    if (!jobData) return []

    let jobs = jobData[activeTab] || []

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      jobs = jobs.filter(job =>
        job.company.toLowerCase().includes(query) ||
        job.position.toLowerCase().includes(query) ||
        job.location.toLowerCase().includes(query)
      )
    }

    // Filter by category
    if (categoryFilter !== 'all') {
      jobs = jobs.filter(job => job.category.toLowerCase() === categoryFilter.toLowerCase())
    }

    // Sort
    jobs = [...jobs].sort((a, b) => {
      switch (sortBy) {
        case 'age':
          return parseInt(a.age) - parseInt(b.age)
        case 'company':
          return a.company.localeCompare(b.company)
        case 'salary':
          const salaryA = parseInt(a.salary?.replace(/[^0-9]/g, '') || '0')
          const salaryB = parseInt(b.salary?.replace(/[^0-9]/g, '') || '0')
          return salaryB - salaryA
        default:
          return 0
      }
    })

    return jobs
  }, [jobData, activeTab, searchQuery, categoryFilter, sortBy])

  const stats = useMemo(() => {
    if (!jobData) return { total: 0, faang: 0, quant: 0 }

    const total = Object.values(jobData).flat().length
    const faang = Object.values(jobData).flat().filter(j => j.category.toLowerCase().includes('faang')).length
    const quant = Object.values(jobData).flat().filter(j => j.category.toLowerCase().includes('quant')).length

    return { total, faang, quant }
  }, [jobData])

  const categories = useMemo(() => {
    if (!jobData) return []
    const cats = new Set(jobData[activeTab]?.map(j => j.category) || [])
    return Array.from(cats).filter(Boolean)
  }, [jobData, activeTab])

  if (!jobData) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p style={{ marginTop: '1rem' }}>Loading jobs...</p>
      </div>
    )
  }

  return (
    <main>
      <header className="header">
        <div className="container header-content">
          <div className="logo">2026 SWE Jobs</div>
          <nav className="nav">
            <button
              className={`nav-link ${activeTab === 'intern-usa' ? 'active' : ''}`}
              onClick={() => setActiveTab('intern-usa')}
            >
              USA Internships
            </button>
            <button
              className={`nav-link ${activeTab === 'newgrad-usa' ? 'active' : ''}`}
              onClick={() => setActiveTab('newgrad-usa')}
            >
              USA New Grad
            </button>
            <button
              className={`nav-link ${activeTab === 'intern-intl' ? 'active' : ''}`}
              onClick={() => setActiveTab('intern-intl')}
            >
              Intl Internships
            </button>
            <button
              className={`nav-link ${activeTab === 'newgrad-intl' ? 'active' : ''}`}
              onClick={() => setActiveTab('newgrad-intl')}
            >
              Intl New Grad
            </button>
          </nav>
        </div>
      </header>

      <div className="hero">
        <div className="container">
          <h1>2026 Software Engineering Jobs</h1>
          <p>
            The most comprehensive list of Software Engineering internships and new graduate
            positions. Updated daily.
          </p>
          <div className="stats">
            <div className="stat">
              <div className="stat-number">{stats.total}</div>
              <div className="stat-label">Total Positions</div>
            </div>
            <div className="stat">
              <div className="stat-number">{stats.faang}</div>
              <div className="stat-label">FAANG+ Jobs</div>
            </div>
            <div className="stat">
              <div className="stat-number">{stats.quant}</div>
              <div className="stat-label">Quant Positions</div>
            </div>
            <div className="stat">
              <div className="stat-number">{filteredAndSortedJobs.length}</div>
              <div className="stat-label">
                {activeTab.includes('intern') ? 'Internships' : 'New Grad'} ({activeTab.includes('usa') ? 'USA' : 'International'})
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="controls">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search by company, position, or location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="filters">
            <select
              className="filter-select"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="all">All Categories</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <select
              className="filter-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="age">Sort by: Recently Posted</option>
              <option value="company">Sort by: Company</option>
              <option value="salary">Sort by: Salary</option>
            </select>
          </div>
        </div>

        {filteredAndSortedJobs.length === 0 ? (
          <div className="no-results">
            <h2>No jobs found</h2>
            <p>Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Position</th>
                  <th>Location</th>
                  {filteredAndSortedJobs.some(j => j.salary) && <th>Salary</th>}
                  <th>Category</th>
                  <th>Posted</th>
                  <th>Apply</th>
                </tr>
              </thead>
              <tbody>
                {filteredAndSortedJobs.map((job, index) => (
                  <tr key={index}>
                    <td className="company-cell">
                      {job.companyUrl ? (
                        <a href={job.companyUrl} target="_blank" rel="noopener noreferrer">
                          {job.company}
                        </a>
                      ) : (
                        job.company
                      )}
                    </td>
                    <td className="position-cell">{job.position}</td>
                    <td className="location-cell">{job.location}</td>
                    {filteredAndSortedJobs.some(j => j.salary) && (
                      <td className="salary-cell">{job.salary || '-'}</td>
                    )}
                    <td>
                      <span className={`category-badge category-${job.category.toLowerCase().replace(/\+/g, '')}`}>
                        {job.category}
                      </span>
                    </td>
                    <td className="age-cell">{job.age}</td>
                    <td>
                      {job.applyUrl && (
                        <a
                          href={job.applyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="apply-button"
                        >
                          Apply
                        </a>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <footer className="footer">
        <div className="container">
          <div className="footer-links">
            <a href="https://github.com/Ayushnot41/2026-SWE-College-Jobs" target="_blank" rel="noopener noreferrer" className="footer-link">
              GitHub Repository
            </a>
            <a href="https://speedyapply.com" target="_blank" rel="noopener noreferrer" className="footer-link">
              SpeedyApply
            </a>
            <a href="https://discord.gg/gaJnCmTHuN" target="_blank" rel="noopener noreferrer" className="footer-link">
              Discord Community
            </a>
          </div>
          <p>&copy; 2024-2026 SWE College Jobs. Updated daily.</p>
        </div>
      </footer>
    </main>
  )
}
