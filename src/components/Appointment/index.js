import {useState} from 'react'
import {Link} from 'react-router-dom'
import Header from '../Header'
import './index.css'

const Appointment = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [dateTime, setDataTime] = useState('')
  const [submit, setSubmit] = useState(false)
  const [isError, setIsError] = useState(false)
  const onChangeName = event => {
    setName(event.target.value)
  }
  const onChangeEmail = event => {
    setEmail(event.target.value)
  }
  const onChangeDateTime = event => {
    setDataTime(event.target.value)
  }

  const onChangeSubmit = event => {
    event.preventDefault()
    if (name !== '' && email !== '' && dateTime !== '') {
      setSubmit(true)
    } else {
      setIsError(true)
    }
  }

  const renderSuccesAppointment = () => (
    <div className="sucess-wrapper">
      <h1 className="sucess-conform">Booking Confirmation</h1>
      <div className="sucess-container">
        <h1 className="sucess-container-name">
          <span className="sucess-span">Patient: </span>
          {name}
        </h1>
        <p className="sucess-container-email">
          <span className="sucess-span">Email: </span>
          {email}
        </p>
        <p className="sucess-container-dateTime">
          <span className="sucess-span">Booking Time: </span>
          {dateTime}
        </p>
        <p className="sucess-container-instructions">
          Please arrive 10 minutes before your scheduled time and carry a valid
          ID proof. If you need to reschedule or cancel your appointment, use
          the link sent to your email. For any queries, feel free to contact our
          support team.
        </p>
        <p className="sucess-container-booked">
          Appointment booked successfully!
        </p>
        <Link to="/">
          <button type="button" className="back-btn">
            Back
          </button>
        </Link>
      </div>
    </div>
  )

  const renderAppointmentForm = () => (
    <div className="form-wrapper">
      <h1 className="form-wrapper-heading">
        Fill The Form To get The Appointment
      </h1>
      <form className="form-container" onSubmit={onChangeSubmit}>
        <h1 className="form-heading">Appointment Form</h1>
        <div className="form-sider">
          <label htmlFor="name">NAME</label>
          <input
            type="text"
            id="name"
            className="input-form"
            onChange={onChangeName}
            value={name}
          />
        </div>
        <div className="form-sider">
          <label htmlFor="email">EMAIL</label>
          <input
            type="text"
            id="email"
            className="input-form"
            onChange={onChangeEmail}
            value={email}
          />
        </div>
        <div className="form-sider">
          <label htmlFor="appointment">Choose Appointment Date & Time:</label>
          <input
            type="datetime-local"
            id="appointment"
            name="appointment"
            className="input-form2"
            onChange={onChangeDateTime}
            value={dateTime}
          />
        </div>
        <button type="submit" className="form-submission">
          Submit
        </button>
        {isError && <p className="form-error">Fill the form completely</p>}
      </form>
      <p className="form-instruction">
        After submitting the form, you will receive a confirmation email with
        your appointment details. Please make sure all fields are filled
        correctly. If you face any issues, contact our support team for
        assistance.
      </p>
    </div>
  )

  return (
    <>
      <Header />
      {submit === true ? renderSuccesAppointment() : renderAppointmentForm()}
    </>
  )
}

export default Appointment
