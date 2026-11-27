import React, { useEffect, useMemo, useState } from 'react'
import { FaBackward, FaForward, FaSearch, FaTrash } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { deleteResumeAPI, getAllResumeAPI } from '../services/allAPI';



function Allresume() {
  const[allResumes,setAllResumes]=useState([])
  const[searchKey,setSearchKey]=useState("")
  const[dummyResumes,setDummyResumes]=useState([])
  const[currentPage,setCurrentPage]=useState(1)
  const rowsPerPage=4
  const lastIndexOfCurrentpage=currentPage*rowsPerPage
  const firstIndexofCurrentPage= lastIndexOfCurrentpage-rowsPerPage
  const currentResumes=allResumes.slice(firstIndexofCurrentPage,lastIndexOfCurrentpage)
  const totalPages=Math.ceil(allResumes.length/rowsPerPage)


  const getAllResumes=async()=>{
    const result= await getAllResumeAPI()
    console.log(result);
    if(result.status==200){
      setAllResumes(result.data)
      setDummyResumes(result.data)
    }
  }

  const removeResume=async(id)=>{
    
    if(confirm("Are you sure.. do you want to remove resume?")){
      const result= await deleteResumeAPI(id)
      if(result.status==200) {
        getAllResumes()
      }
      
    }
  }

  useEffect(()=>{
    getAllResumes()
  },[])

  const searchOutput=useMemo(()=>{
    setAllResumes(dummyResumes.filter(item=>item.job.toLowerCase().includes(searchKey.toLowerCase())))
  },[searchKey])


  return (
    <>
        <div className="my-5 container d-flex justify-content-center align-items-center flex-column">
          <h1>All Saved Resumes</h1>
          <p style={{ textAlign:'justify'}} className='my-5'>All resumes submitted to the platform in one place, allowing administrators or recruiters to efficiently view, search, filter, and manage candidate profiles. It provides a quick overview of available candidates and their key details, making the recruitment and candidate-selection process more organized and efficient.</p>
          <div className="d-flex justify-content-center align-items-center w-50">
            <input onChange={e=>{setSearchKey(e.target.value);setCurrentPage(1)}} type="text" placeholder='Search Candidate by their Job Roles' className='form-control' />
            <FaSearch style={{marginLeft:'-30px'}}/>
          </div>
            <table className='my-5 table table-hover tabel-stripped'>
              <thead>
                <tr className='table-dark'>
                  <th>#</th>
                  <th>Resume</th>
                  <th>Job Role</th>
                  <th>...</th>
                </tr>
              </thead>
              <tbody>

                { currentResumes.length > 0 ? 
                currentResumes.map((resume, index) => (
                  <tr key={resume.id}>
                  <td>{index + 1 }</td>
                  <td> <Link to={`/view/${resume.id}`}>{resume.fullName.toUpperCase()}</Link></td>
                  <td>{resume.job.toUpperCase()}</td>
                  <td> <button className='btn text-danger' onClick={()=> removeResume(resume.id)}> <FaTrash /> </button> </td>
                </tr>
                )) : <p>Nothing to display</p>
                }

              </tbody>
            </table>

            {/* Pagination */}
            <div className="d-flex align-items-center">
              <button className='btn' onClick={()=>setCurrentPage(currentPage-1)}>
                <FaBackward />
              </button>
             { currentPage } of {totalPages}
              <button className='btn' onClick={()=>setCurrentPage(currentPage+1)}>
                <FaForward />
              </button>
            </div>
            
        </div>
    </>
  )
}

export default Allresume