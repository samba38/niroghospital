import {useState, useEffect} from 'react'
import './index.css'
import Header from '../Header'
import DoctorInfo from '../DoctorInfo'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}
const Landing = () => {
  const [doctorInfo, setdoctorInfo] = useState([])
  const [searchInput, setSearchInput] = useState('')
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)
  useEffect(() => {
    const getDoctor = async () => {
      setApiStatus(apiStatusConstants.inProgress)
      const url = 'https://backend-assignment-1-3q89.onrender.com/doctors/'
      const response = await fetch(url)
      if (response.ok === true) {
        const fetchedData = await response.json()
        const updateData = fetchedData.map(eachItem => ({
          id: eachItem.id,
          name: eachItem.name,
          availability: eachItem.availability,
          consultationFee: eachItem.consultation_fee,
          experience: eachItem.experience,
          languagesSpoken: eachItem.languages_spoken,
          profileImage: eachItem.profile_image,
          ratings: eachItem.ratings,
          specialization: eachItem.specialization,
          summary: eachItem.summary,
        }))
        console.log(updateData)
        setdoctorInfo(updateData)
        setApiStatus(apiStatusConstants.success)
      } else {
        setApiStatus(apiStatusConstants.failure)
      }
    }
    getDoctor()
  }, [])

  const onSearchInput = event => {
    setSearchInput(event.target.value)
  }
  const renderDoctorDetails = () => {
    const filterData = doctorInfo.filter(
      eachItem =>
        searchInput === '' ||
        eachItem.specialization
          .toLowerCase()
          .includes(searchInput.toLowerCase()) ||
        eachItem.name.toLowerCase().includes(searchInput.toLowerCase()),
    )

    return (
      <div>
        <ul className="unorder-list-doctor">
          {filterData.map(eachList => (
            <DoctorInfo key={eachList.id} details={eachList} />
          ))}
        </ul>
      </div>
    )
  }

  const renderLoadingView = () => (
    <div>
      <h1>Loading...</h1>
    </div>
  )

  const renderFailureView = () => <h1>Try Again</h1>

  const renderAllProducts = () => {
    switch (apiStatus) {
      case apiStatusConstants.success:
        return renderDoctorDetails()
      case apiStatusConstants.failure:
        return renderFailureView()
      case apiStatusConstants.inProgress:
        return renderLoadingView()
      default:
        return null
    }
  }
  return (
    <>
      <Header />
      <h1 className="landing-page-heading">Doctors You Can Consult</h1>
      <div className="home-container">
        <input
          type="search"
          className="search-input"
          onChange={onSearchInput}
          value={searchInput}
          placeholder="SEARCH"
        />
        {renderAllProducts()}
      </div>
    </>
  )
}

export default Landing
