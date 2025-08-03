import {useState, useEffect} from 'react'
import Header from '../Header'
import DoctorSummary from '../DoctorSummary'
import './index.css'

const DoctorProfile = props => {
  const [doctorInfo, setdoctorInfo] = useState({})
  useEffect(() => {
    const getDoctor = async () => {
      const {match} = props
      const {params} = match
      const {id} = params
      const url = `https://backend-assignment-1-3q89.onrender.com/doctors/${id}`
      const response = await fetch(url)
      const fetchedData = await response.json()
      const updateData = {
        id: fetchedData.id,
        name: fetchedData.name,
        availability: fetchedData.availability,
        consultationFee: fetchedData.consultation_fee,
        experience: fetchedData.experience,
        languagesSpoken: fetchedData.languages_spoken,
        profileImage: fetchedData.profile_image,
        ratings: fetchedData.ratings,
        specialization: fetchedData.specialization,
        summary: fetchedData.summary,
      }
      console.log(updateData)
      setdoctorInfo(updateData)
    }
    getDoctor()
  }, [])
  const renderDoctorSummary = () => (
    <div>
      <DoctorSummary details={doctorInfo} />
    </div>
  )
  return (
    <>
      <Header />
      {renderDoctorSummary()}
    </>
  )
}

export default DoctorProfile
