 import Bgcolo from "./compontes/Bgcolo"
import BooleanExample from "./compontes/BooleanExample"
import BooleanExample2 from "./compontes/BooleanExample2"
import DisplayAddListArray from "./compontes/DisplayAddListArray"
import DisplayListArray from "./compontes/DisplayListArray"
import EmployeeDetails from "./compontes/EmployeeDetails"
import InputState from "./compontes/InputState"
import NumbeerExample from "./compontes/NumbeerExample"
import RemoveLIstArray from "./compontes/RemoveLIstArray"
import SerachInput from "./compontes/SerachInput"
import StringExample from "./compontes/StringExample"
import StudentDetailsObject from "./compontes/StudentDetailsObject"
import UseEffectApi from "./compontes/UseEffectApi"
import UseEffectApiFetch from "./compontes/UseEffectApiFetch"
import UseEffectDigitalClock from "./compontes/UseEffectDigitalClock"
import UseEffectEmpty from "./compontes/UseEffectEmpty"
import UseEffectExample from "./compontes/UseEffectExample"
import UseEffectWithDepencyArray from "./compontes/UseEffectWithDepencyArray"
import StudentUpadateData from "./StudentUpadateData"


function App() {
// What is useState in React?
// useState is a Raect Hook used to mange state(data) inside a functional component.
// when the state values changed, React Automatically re-renders the componet and updates UI  

// syntax : const[state, setState] = useState(initialvalue);


//state: store the current values
//setstate : updated the state values
//initilize : Initial value of the state 
  return (
    <>
     

      {/* <h1>Welcome to Fct</h1>
      <div className="container">
        <div className="row">
          <div className="col-md-4">
            <NumbeerExample/>
          </div>
        </div>
      </div> */}

      {/* <h2>String Example</h2> */}
      {/* <StringExample/> */}
      {/* <BooleanExample/>
      <BooleanExample2/> */}
      {/* <DisplayListArray/>
      <DisplayAddListArray/>
      <RemoveLIstArray/>
      <StudentDetailsObject/>
      <StudentUpadateData/>
      <EmployeeDetails/>
      <InputState/>
      <SerachInput/> */}
      {/* <Bgcolo/> */}
      {/* <UseEffectExample/> */}
      {/* <UseEffectEmpty/> */}
      {/* <UseEffectWithDepencyArray/> */}
      {/* <UseEffectDigitalClock/> */}
      {/* <UseEffectApi/> */}
      <UseEffectApiFetch/>

      
       
    </>
  )
}

export default App
