import {BrowserRouter, Route, Switch, Redirect} from 'react-router-dom'
import Landing from './components/Landing'
import DoctorProfile from './components/DoctorProfile'
import Appointment from './components/Appointment'
import './App.css'

const App = () => (
  <BrowserRouter>
    <Switch>
      <Route exact path="/" component={Landing} />
      <Route exact path="/doctors/:id" component={DoctorProfile} />
      <Route exact path="/form" component={Appointment} />
    </Switch>
  </BrowserRouter>
)

export default App
