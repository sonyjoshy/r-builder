import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getAllDownloadResumeAPI } from '../services/allAPI'
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);


const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  maxHeight: "80vh",
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};


function Downloads() {

    const [open, setOpen] = React.useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);

  const[downloads,setAllDownloads] = useState([])
  // store jobRoles
  const[label,setLabel] = useState([])
  //store count of jobs
  const[value,setValue] = useState([])
  const colorPallette =['#4a1000','#1c9cc3','#9d3214','#541ba4','#064a00','#95b914']
  const backgroundColor = label.map((value,index)=>colorPallette[index%colorPallette.length])

  const data = {
  labels: label,
  datasets: [
    {
      label: 'Downloads',
      data: value,
      backgroundColor
    },
  ],
};



  const getAllDownloads = async()=>{
    const result = await getAllDownloadResumeAPI()
    // console.log(result);
    if(result.status==200){
      setAllDownloads(result.data)
      const output = {}
      result.data.forEach(item=>{
        const currentJob = item.jobRole
        if(currentJob in output){
          output[currentJob]+=1
        }else {
          output[currentJob]=1
        }
      
      })
      setLabel(Object.keys(output))
      setValue(Object.values(output))
    }
  }

  useEffect(()=>{
    getAllDownloads()
  },[])


  return (
    <>
        <div className="container my-5">
          <div className="d-flex justify-content-between align-items-center">
            <h2>All Downloaded Resume Details</h2>
            <button onClick={handleOpen} style={{ backgroundColor:'#714a2f'}} className='btn text-light'> View in Chart</button>
          </div>

          <p className='my-3 fw-bolder'> Total Downloaded resumes from our site is <span className='text-danger fs-4'>{downloads.length}</span></p>
          <div className="row my-5"> 
            {/* duplicate according to download resume count */}

           {downloads.length>0? downloads.map(resume=>(
            <div className="col-lg-4 mb-3">
              <div style={{ height:'400px'}} className='shadow p-3 rounded'>
                <h6>Review at: {resume?.timeStamp}</h6>
                <div className="mt-3 text-center">
                  <Link to={`/view/${resume?.resumeId}`}><img className='w-100' height={'300px'} src={resume?.resumeImg}  alt="download cv" /></Link>
                </div>
              </div>
            </div>)):<p>Nothing to Display</p>
            
           }

          </div>

        </div>

         <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Download Chart
          </Typography>
          <Box id="modal-modal-description" sx={{ mt: 2 }}>
            <div className='d-flex justify-content-center align-items-center m-5'>
            <Pie data={data}/>
            </div>
            <p style={{textAlign:'justify'}}>This chart provides an overview of the number of CV downloads associated with different job roles on the website. It helps visualize the demand and engagement for CVs across various career categories, making it easier to identify which job roles attract the highest number of downloads. By comparing download counts across roles, the chart can provide useful insights into user preferences and the popularity of different career opportunities on the platform.

            </p>
          </Box>
        </Box>
      </Modal>
    </>
  )
}

export default Downloads