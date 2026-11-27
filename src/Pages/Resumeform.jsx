import React, { useState } from 'react'
import Userinputs from '../Components/Userinputs'
import Preview from '../Components/Preview'

function Resumeform() {
  const[resumeDetails,setResumeDetails]=useState({
    fullName:"",
    location:"",
    job:"",
    email:"",
    phone:"",
    linkedin:"",
    github:"",
    degree:"",
    college:"",
    year:"",
    skills:[],
    summary:""
  })
  return (
    <div>
        <div className="container my-5">
          <div className="row">
            <div className="col-lg-6">
              <Userinputs setResumeDetails={setResumeDetails} resumeDetails={resumeDetails}/>
            </div>
            <div className="col-lg-6">
              {resumeDetails.fullName && <Preview resumeDetails={resumeDetails}/>}
            </div>
          </div>
        </div>
    </div>
  )
}

export default Resumeform