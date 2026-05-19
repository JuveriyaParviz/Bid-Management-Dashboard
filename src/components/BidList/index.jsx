import {useEffect, useState} from 'react'
import BidRow from '../BidRow'
import './index.css'

const BidList = () => {
  const [bids, setBids] = useState([])
  const [searchInput, setSearchInput] = useState('')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('')

  const getBids = async () => {
    let url = 'https://edtech-exam-api.vercel.app/api/bids'

    const params = new URLSearchParams()

    if (search) {
      params.append('createdBy', search)
    }

    if (sort) {
      params.append('sortBy', sort)
    }

    if (params.toString()) {
      url += `?${params.toString()}`
    }

    const response = await fetch(url)
    const data = await response.json()

    setBids(data.data || [])
  }

  useEffect(() => {
    getBids()
  }, [search, sort])

  const handleSearch = () => {
    setSearch(searchInput)
  }

  return (
    <div className="bid-container">
      <div className="top-section">
        <h1 className="bid-title">Bid Created</h1>

        <div className="actions">
          <input
            type="text"
            placeholder="Search by creator"
            className="search-input"
            value={searchInput}
            onChange={e => setSearchInput(e.target.value)}
          />

          <button className="search-btn" onClick={handleSearch}>
            Search
          </button>

          <select
            className="sort-dropdown"
            value={sort}
            onChange={e => setSort(e.target.value)}
          >
            <option value="">Sort By</option>
            <option value="asc">Oldest First</option>
            <option value="desc">Newest First</option>
          </select>
        </div>
      </div>

      <table className="bid-table">
        <thead>
          <tr>
            <th>S.No</th>
            <th>Bid Number</th>
            <th>Created By</th>
            <th>Vehicle Type</th>
            <th>Material Weight</th>
          </tr>
        </thead>

        <tbody>
          {bids.map((each, index) => (
            <BidRow key={each.id} details={each} index={index} />
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default BidList