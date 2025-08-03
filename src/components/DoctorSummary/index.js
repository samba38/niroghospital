import {Redirect, Link} from 'react-router-dom'
import './index.css'

const DoctorSummary = props => {
  const {details} = props
  const {
    id,
    name,
    specialization,
    experience,
    profileImage,
    ratings,
    summary,
    languagesSpoken,
    consultationFee,
    availability,
  } = details

  return (
    <div className="summary-list">
      <div>
        <img src={profileImage} className="summary-list-img" alt="summary" />
      </div>

      <div className="summary-profile">
        <h1 className="summary-list-heading">
          <span className="summary-span">NAME: </span>
          {name}
        </h1>
        <p className="summary-list-heading-spel">
          <span className="summary-span">SPECIALIZATION: </span>
          {specialization}
        </p>
        <p className="summary-list-exper">
          <span className="summary-span">EXPERIENCE: </span>
          {experience}
        </p>
        <p className="summary-list-deta">{summary}</p>
        <p className="summary-list-rating">
          <span className="summary-span">RATINGS: </span>
          {ratings}
        </p>
        <p className="summary-list-fee">
          <span className="summary-span">CONSULTANCY FEES: </span>
          {consultationFee}
        </p>
        <p className="summary-list-languag">
          <span className="summary-span">LANGUAGE: </span>
          {languagesSpoken}
        </p>
        <p className="summary-list-avail">
          <span className="summary-span">AVAILABILITY: </span>
          {availability}
        </p>
        {availability === 'Yes' ? (
          <Link to="/form">
            <button type="button" className="summary-book-btn">
              Book Appointment
            </button>
          </Link>
        ) : (
          <p>Not Avaliable Now</p>
        )}
      </div>
    </div>
  )
}

export default DoctorSummary
