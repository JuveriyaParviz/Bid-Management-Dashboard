import {useNavigate} from 'react-router-dom'

const BidRow = ({details, index}) => {
  const navigate = useNavigate()

  return (
  <tr onClick={() => navigate(`/bid/${details.id}`)}>
    <td>{index + 1}</td>

    <td>{details.bidNumber}</td>

    <td>{details.createdBy}</td>

    <td>{details.vehicleType}</td>

    <td>{details.materialWeight}</td>
  </tr>
)
}

export default BidRow