import {Redirect, Link} from 'react-router-dom'
import './index.css'

const DoctorInfo = props => {
  const {details} = props
  const {
    id,
    name,
    specialization,
    profileImage,
    experience,
    availability,
    ratings,
  } = details
  return (
    <li className="list-doctor">
      <img src={profileImage} className="list-doctor-img" alt="profile" />
      <h1 className="list-doctor-heading">{name}</h1>
      <p className="list-doctor-paragraph">
        <span className="span-list">specialization: </span>
        {specialization}
      </p>
      <p className="list-doctor-paragraph">
        <span className="span-list">Availability: </span>
        {availability}
      </p>
      <p className="list-doctor-paragraph">
        <span className="span-list">Rating: </span>
        {ratings}
      </p>
      <Link to={`doctors/${id}`}>
        <button type="button" className="list-doctor-btn">
          Checkout
        </button>
      </Link>
    </li>
  )
}

export default DoctorInfo
