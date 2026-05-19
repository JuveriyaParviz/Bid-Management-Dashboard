import {useEffect, useState} from 'react'
import {useParams} from 'react-router-dom'
import './index.css'

const BidDetails = () => {
  const {id} = useParams()

  const [data, setData] = useState(null)

  const getDetails = async () => {
    const response = await fetch(
      `https://edtech-exam-api.vercel.app/api/bids?id=${id}`,
    )

    const result = await response.json()

    setData(result.data || result)
  }

  useEffect(() => {
    getDetails()
  }, [id])

  if (!data) {
    return <h1>Loading...</h1>
  }

  return (
    <div className="details-container">
      <h1 className="details-title">Bid Details</h1>

      <div className="detail-card">
        <p>
          <strong>Bid Number:</strong> {data.bidNumber}
        </p>

        <p>
          <strong>Created By:</strong> {data.createdBy}
        </p>

        <p>
          <strong>Vehicle Type:</strong> {data.vehicleType}
        </p>

        <p>
          <strong>Body Type:</strong> {data.bodyType}
        </p>

        <p>
          <strong>Material Weight:</strong> {data.materialWeight}
        </p>
      </div>
    </div>
  )
}

export default BidDetails