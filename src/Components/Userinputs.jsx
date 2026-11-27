import React from 'react'
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { FormControl, InputLabel, TextField ,Select,MenuItem} from '@mui/material';
import jobRole from '../assets/jobRole.json'
import jobSkills from '../assets/jobSkills.json'
import summaries from '../assets/summaries.json'
import {saveResumeAPI }from '../services/allAPI';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const steps = ['Basic Information', 'Contact Details', 'Educational Details', 'Review & Submit'];

function Userinputs({setResumeDetails, resumeDetails}) {

  // console.log(resumeDetails);
  
  const [activeStep, setActiveStep] = React.useState(0);
  const navigate = useNavigate()

  const handleNext = () => {

    setActiveStep((prevActiveStep) => prevActiveStep + 1);

  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };


  //render steps

  const renderStepsContent = (stepCount) => {
    switch (stepCount) {
      case 0: return (
        <div>
          <h3>Personal Details</h3>
          <div className='p-3 row'>
            <TextField id="standard-basic" label="Fullname" variant="standard" value={resumeDetails.fullName}
            onChange={e=>setResumeDetails({...resumeDetails,fullName:e.target.value})}
            />

              
            <TextField id="standard-basic" label="Location" variant="standard" value={resumeDetails.location}
            onChange={e=>setResumeDetails({...resumeDetails,location:e.target.value})}
            />

            <FormControl variant='standard'>
              <InputLabel id="demo-simple-select-label">Choose Job Title</InputLabel>
              <Select labelId="demo-simple-select-label" id="demo-simple-select" label="Job" value={resumeDetails.job}
              onChange={e=>setResumeDetails({...resumeDetails,job:e.target.value})} >
                {jobRole.jobRoles.map(job=>(
                    <MenuItem key={job} value={job}>{job}</MenuItem>
                ))}
                
               
              </Select>
            </FormControl>
          </div>
        </div>
      )

        break;
      case 1: return (
        <div>
          <h3>Contact Details</h3>
          <div className='p-3 row'>
            <TextField id="standard-basic-email" label="Email" variant="standard" value={resumeDetails.email}
             onChange={e=>setResumeDetails({...resumeDetails,email:e.target.value})}
            />

            <TextField id="standard-basic-phone" label="Phone" variant="standard" value={resumeDetails.phone}
            onChange={e=>setResumeDetails({...resumeDetails,phone:e.target.value})}
            />
            <TextField id="standard-basic-linkedin" label="LinkedIn" variant="standard" value={resumeDetails.linkedin}
            onChange={e=>setResumeDetails({...resumeDetails,linkedin:e.target.value})}
            />
            <TextField id="standard-basic-github" label="GitHub" variant="standard" value={resumeDetails.github}
            onChange={e=>setResumeDetails({...resumeDetails,github:e.target.value})}
            />


          </div>
        </div>
      )
      break;

      case 2: return(
         <div>
          <h3>Educational Details</h3>
          <div className='p-3 row'>
            <TextField id="standard-basic-degree" label="Bachelor's Degree" variant="standard" value={resumeDetails.degree} 
             onChange={e=>setResumeDetails({...resumeDetails,degree:e.target.value})}
            />

            <TextField id="standard-basic-college" label="College/University" variant="standard" value={resumeDetails.college}
             onChange={e=>setResumeDetails({...resumeDetails,college:e.target.value})}
            />
            <TextField id="standard-basic-year" label="Year of Graduation" variant="standard" value={resumeDetails.year}
             onChange={e=>setResumeDetails({...resumeDetails,year:e.target.value})}
            />
           
          </div>
        </div>
      )
      break;


      case 3: return (
        <div>
          <p>Our Ai will generate Skills and Summary according to your job role.once the form get submitted, user won't get the chance to update the resume setails.if you want to proceed please click the <b>Generate AI Skills & Summary</b> button to submi.</p>
        </div>
      )
      break;
      default:return null
      break;
    }
  }


  //generateSkills& Summary

  const generateSkillsandSummary=()=>{
    setResumeDetails({...resumeDetails,skills: jobSkills[resumeDetails.job], summary:summaries[resumeDetails.job]});
    handleNext();
  }

  const saveResume=async()=>{
    const{ fullName, location, job, email, phone, linkedin, github, degree, year, college, skills, summary} = resumeDetails
    if(fullName && location && job && email && phone && linkedin && github && degree && year && college && skills && summary){
        const response = await saveResumeAPI(resumeDetails)
        const resumeId=response.data.id
        if(response.status==201){
          toast.success("resume created")
          setTimeout(()=>{
            navigate(`/view/${resumeId}`)
          },2000)
        }else{
          toast.warning(response.error)
          
        }
    }else{
        toast.info("please fill missing fields")
    }
  }
  
  return (
    <div>

      <Box sx={{ width: '100%' }}>
        <Stepper activeStep={activeStep}>
          {steps.map((label, index) => {
            const stepProps = {};
            const labelProps = {};

            return (
              <Step key={label} {...stepProps}>
                <StepLabel {...labelProps}>{label}</StepLabel>
              </Step>
            );
          })}
        </Stepper>
        {activeStep === steps.length ? (
          <React.Fragment>
            <Typography sx={{ mt: 2, mb: 1 }}>
              All steps completed
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
              <Box sx={{ flex: '1 1 auto' }} />
              <Button onClick={saveResume}>
                Finish
              </Button>
            </Box>
          </React.Fragment>
        ) : (
          <React.Fragment>
            <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>

            <Box>

              {/* renderstep content according to active step */}

              {
                renderStepsContent(activeStep)
              }
            </Box>
            <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
              <Button
                color="inherit"
                disabled={activeStep === 0}
                onClick={handleBack}
                sx={{ mr: 1 }}
              >
                Back
              </Button>
              <Box sx={{ flex: '1 1 auto' }} />

              {activeStep === steps.length - 1 ? <Button onClick={generateSkillsandSummary} >Generate AI Skills & Summary </Button> : <Button onClick={handleNext}>Next</Button>}


            </Box>
          </React.Fragment>
        )}
      </Box>
    </div>
  )
}

export default Userinputs